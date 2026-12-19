// Parchiwala — New Customer Registration Form Handler
// Submits directly to the linked Google Form / Google Sheet endpoint.

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScoE6BWSqBERiPC40hA1mXIRh41E-g7PtWLJgZiIUOwq96qOQ/formResponse';

const FIELD_ENTRIES = {
  fullName: 'entry.1897513189',
  whatsapp: 'entry.1467904377',
  address: 'entry.1650951666',
  businessType: 'entry.1694234125',
  product: 'entry.453387709',
  purchaseDateYear: 'entry.324410803_year',
  purchaseDateMonth: 'entry.324410803_month',
  purchaseDateDay: 'entry.324410803_day'
};

function getFieldElements() {
  return [
    {
      el: document.getElementById('reg-full-name'),
      err: document.getElementById('reg-full-name-error'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter the customer full name.';
        if (val.trim().length < 2) return 'Full name must be at least 2 characters.';
        return '';
      }
    },
    {
      el: document.getElementById('reg-whatsapp'),
      err: document.getElementById('reg-whatsapp-error'),
      validate: (val) => {
        const digits = val.replace(/\D/g, '');
        if (!digits) return 'Please enter a WhatsApp mobile number.';
        // Accept 10-digit Indian mobile numbers or 12-digit numbers starting with 91
        const isTenDigit = digits.length === 10;
        const isIndiaPrefixed = digits.length === 12 && digits.startsWith('91');
        if (!isTenDigit && !isIndiaPrefixed) {
          return 'Please enter a valid 10-digit WhatsApp mobile number (with or without +91).';
        }
        return '';
      }
    },
    {
      el: document.getElementById('reg-address'),
      err: document.getElementById('reg-address-error'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter the full business or delivery address.';
        if (val.trim().length < 5) return 'Please provide a more complete address.';
        return '';
      }
    },
    {
      el: document.getElementById('reg-business-type'),
      err: document.getElementById('reg-business-type-error'),
      validate: (val) => (!val ? 'Please select a business type.' : '')
    },
    {
      el: document.getElementById('reg-product'),
      err: document.getElementById('reg-product-error'),
      validate: (val) => (!val ? 'Please select the product purchased.' : '')
    },
    {
      el: document.getElementById('reg-purchase-date'),
      err: document.getElementById('reg-purchase-date-error'),
      validate: (val) => {
        if (!val) return 'Please select the product purchase date.';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return 'Please select a valid date.';
        return '';
      }
    }
  ];
}

function setFieldError(field, message) {
  if (!field.el || !field.err) return;
  if (message) {
    field.el.setAttribute('aria-invalid', 'true');
    field.err.textContent = message;
    field.err.hidden = false;
  } else {
    field.el.removeAttribute('aria-invalid');
    field.err.textContent = '';
    field.err.hidden = true;
  }
}

function setFormStatus(message, isInfo = false) {
  const statusEl = document.getElementById('reg-form-status');
  if (!statusEl) return;
  if (!message) {
    statusEl.hidden = true;
    statusEl.textContent = '';
    statusEl.classList.remove('is-info');
    return;
  }
  statusEl.textContent = message;
  statusEl.classList.toggle('is-info', isInfo);
  statusEl.hidden = false;
}

function submitViaIframeFallback(payload) {
  return new Promise((resolve) => {
    const frameName = 'reg-gform-target-' + Date.now();
    const iframe = document.createElement('iframe');
    iframe.name = frameName;
    iframe.style.display = 'none';
    document.body.appendChild(iframe);

    const hiddenForm = document.createElement('form');
    hiddenForm.action = GOOGLE_FORM_URL;
    hiddenForm.method = 'POST';
    hiddenForm.target = frameName;
    hiddenForm.style.display = 'none';

    payload.forEach((value, key) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      hiddenForm.appendChild(input);
    });

    document.body.appendChild(hiddenForm);
    hiddenForm.submit();

    setTimeout(() => {
      hiddenForm.remove();
      iframe.remove();
      resolve();
    }, 1500);
  });
}

function formatDisplayDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

async function postToGoogleForm(payload) {
  try {
    await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: payload.toString()
    });
    return;
  } catch (err) {
    console.warn('Fetch submission failed, attempting iframe fallback:', err);
  }

  await submitViaIframeFallback(payload);
}

function initCustomerRegistrationForm() {
  const form = document.getElementById('customer-registration-form');
  const submitBtn = document.getElementById('reg-submit-btn');
  const successPanel = document.getElementById('reg-success-panel');
  const resetBtn = document.getElementById('reg-reset-btn');
  const dateInput = document.getElementById('reg-purchase-date');

  if (!form || !submitBtn || !successPanel) return;

  // Prevent accidentally picking far-future dates while still allowing today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.max = `${yyyy}-${mm}-${dd}`;
  }

  const fields = getFieldElements();
  const touched = new WeakSet();
  let isSubmitting = false;

  // Validate on blur (once edited), clear error immediately on input/change
  fields.forEach((field) => {
    if (!field.el) return;

    field.el.addEventListener('input', () => {
      touched.add(field.el);
      if (field.el.getAttribute('aria-invalid') === 'true') {
        setFieldError(field, field.validate(field.el.value));
      }
    });

    field.el.addEventListener('change', () => {
      touched.add(field.el);
      setFieldError(field, field.validate(field.el.value));
    });

    field.el.addEventListener('blur', () => {
      if (touched.has(field.el) || field.el.value) {
        setFieldError(field, field.validate(field.el.value));
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    let firstInvalidField = null;
    fields.forEach((field) => {
      if (!field.el) return;
      touched.add(field.el);
      const errorMsg = field.validate(field.el.value);
      setFieldError(field, errorMsg);
      if (errorMsg && !firstInvalidField) {
        firstInvalidField = field.el;
      }
    });

    if (firstInvalidField) {
      setFormStatus('Please review and fix the highlighted fields above.');
      firstInvalidField.focus();
      return;
    }

    isSubmitting = true;
    const origLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Registration...';
    setFormStatus('Sending your registration securely...', true);

    const fullName = document.getElementById('reg-full-name').value.trim();
    const whatsapp = document.getElementById('reg-whatsapp').value.trim();
    const address = document.getElementById('reg-address').value.trim();
    const businessType = document.getElementById('reg-business-type').value;
    const product = document.getElementById('reg-product').value;
    const isoDate = document.getElementById('reg-purchase-date').value;
    const [year, month, day] = isoDate.split('-').map((part) => String(parseInt(part, 10)));

    // Google Forms expects split _year, _month, _day parameters for Date fields
    const payload = new URLSearchParams();
    payload.append(FIELD_ENTRIES.fullName, fullName);
    payload.append(FIELD_ENTRIES.whatsapp, whatsapp);
    payload.append(FIELD_ENTRIES.address, address);
    payload.append(FIELD_ENTRIES.businessType, businessType);
    payload.append(FIELD_ENTRIES.product, product);
    payload.append(FIELD_ENTRIES.purchaseDateYear, year);
    payload.append(FIELD_ENTRIES.purchaseDateMonth, month);
    payload.append(FIELD_ENTRIES.purchaseDateDay, day);
    payload.append('fvv', '1');
    payload.append('pageHistory', '0');

    await postToGoogleForm(payload);

    // Populate confirmation strictly with textContent (no XSS risk)
    document.getElementById('reg-confirm-name').textContent = fullName;
    document.getElementById('reg-confirm-product').textContent = product;
    document.getElementById('reg-confirm-phone').textContent = whatsapp;
    document.getElementById('reg-confirm-business').textContent = businessType;
    document.getElementById('reg-confirm-date').textContent = formatDisplayDate(isoDate);

    setFormStatus('');
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus?.();

    submitBtn.disabled = false;
    submitBtn.textContent = origLabel;
    isSubmitting = false;
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      fields.forEach((field) => setFieldError(field, ''));
      setFormStatus('');
      successPanel.hidden = true;
      form.hidden = false;
      document.getElementById('reg-full-name')?.focus();
    });
  }
}

document.addEventListener('DOMContentLoaded', initCustomerRegistrationForm);
