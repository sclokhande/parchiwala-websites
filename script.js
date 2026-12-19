// Parchiwala - Website Interactivity & Thermal Printer Simulator

// 1. Mock Screen Data for Phone Showcase (Matching exact App design)
const screenTemplates = {
  dashboard: `
    <div class="app-top-nav">
      <div class="app-brand-title">
        <img src="logo_emblem.png" class="app-logo-small" alt="Parchiwala Logo">
        <span>PARCHIWALA</span>
      </div>
      <div class="app-help-icon">?</div>
    </div>

    <div class="app-body-container">
      <div class="app-section-header">
        <span>Overview Metrics</span>
        <span class="app-swipe-hint">Swipe for Total 👉</span>
      </div>

      <div class="app-hero-sales-card">
        <div class="app-hero-icon-bg">💵</div>
        <div>
          <div class="app-hero-label">TODAY'S SALES REVENUE</div>
          <div class="app-hero-val">Rs. 14,250.00</div>
        </div>
      </div>

      <div class="app-metrics-row">
        <div class="app-sub-card card-collected">
          <span class="sub-card-tag green-tag">✓ Collected</span>
          <div class="sub-card-val green-val">Rs. 13,000.00</div>
        </div>
        <div class="app-sub-card card-outstanding">
          <span class="sub-card-tag orange-tag">🕒 Outstanding</span>
          <div class="sub-card-val orange-val">Rs. 1,250.00</div>
        </div>
      </div>

      <div class="app-section-header" style="margin-top: 14px;">
        <span>Quick Actions</span>
      </div>

      <div class="app-quick-actions">
        <button class="app-qa-btn btn-teal">🧾 New Invoice</button>
        <button class="app-qa-btn btn-outline">📦 Inventory</button>
      </div>

      <div class="app-section-header" style="margin-top: 14px;">
        <span>Today's Invoices (3)</span>
      </div>

      <div class="app-invoices-card">
        <div class="app-inv-item">
          <div class="app-inv-left">
            <strong>Inv #P-1042</strong>
            <p>Walk-in Customer • Cash</p>
          </div>
          <div class="app-inv-right">
            <span>Rs. 340.00</span>
          </div>
        </div>
        <div class="app-inv-item">
          <div class="app-inv-left">
            <strong>Inv #P-1041</strong>
            <p>Ramesh Sharma • UPI</p>
          </div>
          <div class="app-inv-right">
            <span>Rs. 12,660.00</span>
          </div>
        </div>
        <div class="app-inv-item">
          <div class="app-inv-left">
            <strong>Inv #P-1040</strong>
            <p>Anjali Verma • Udhar</p>
          </div>
          <div class="app-inv-right">
            <span style="color:var(--color-warning);">Rs. 1,250.00</span>
          </div>
        </div>
      </div>
    </div>

    <div class="app-bottom-tabbar">
      <div class="app-tab active">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">Home</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🧾</span>
        <span class="tab-label">Billing</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">📦</span>
        <span class="tab-label">Products</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">👥</span>
        <span class="tab-label">Customers</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🏪</span>
        <span class="tab-label">Profile</span>
      </div>
    </div>
  `,
  builder: `
    <div class="app-top-nav">
      <div class="app-brand-title">
        <span>➕ NEW INVOICE</span>
      </div>
      <div class="app-help-icon">?</div>
    </div>
    <div class="app-body-container">
      <div class="app-customer-picker">
        <span>👤 Walk-in Customer</span>
        <span>▼</span>
      </div>
      <div class="app-billing-item-list">
        <div class="app-billing-item-row">
          <div>
            <div class="app-billing-item-name">Premium Tea Powder</div>
            <div class="app-billing-item-qty">2 pc x Rs. 120.00</div>
          </div>
          <div class="app-billing-item-total">Rs. 240.00</div>
        </div>
        <div class="app-billing-item-row">
          <div>
            <div class="app-billing-item-name">Fresh Milk 1L</div>
            <div class="app-billing-item-qty">3 pc x Rs. 60.00</div>
          </div>
          <div class="app-billing-item-total">Rs. 180.00</div>
        </div>
        <div class="app-billing-item-row">
          <div>
            <div class="app-billing-item-name">Refined Sugar 1Kg</div>
            <div class="app-billing-item-qty">1 pc x Rs. 45.00</div>
          </div>
          <div class="app-billing-item-total">Rs. 45.00</div>
        </div>
      </div>
      <div class="app-billing-summary">
        <div class="app-summary-row">
          <span>Subtotal:</span>
          <span>Rs. 465.00</span>
        </div>
        <div class="app-summary-row">
          <span>GST (18% included):</span>
          <span>Rs. 70.93</span>
        </div>
        <div class="app-summary-row app-summary-total">
          <span>TOTAL DUE:</span>
          <span>Rs. 465.00</span>
        </div>
      </div>
      <div class="app-btn-action" style="background-color: var(--color-primary); margin-top: 14px;">
        🔌 Print Thermal Bill (Rs. 465)
      </div>
    </div>
    <div class="app-bottom-tabbar">
      <div class="app-tab">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">Home</span>
      </div>
      <div class="app-tab active">
        <span class="tab-icon">🧾</span>
        <span class="tab-label">Billing</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">📦</span>
        <span class="tab-label">Products</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">👥</span>
        <span class="tab-label">Customers</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🏪</span>
        <span class="tab-label">Profile</span>
      </div>
    </div>
  `,
  preview: `
    <div class="app-top-nav">
      <div class="app-brand-title">
        <span>📄 PRINT PREVIEW</span>
      </div>
      <div class="app-help-icon">?</div>
    </div>
    <div class="app-body-container">
      <div class="app-ticket-view">
        <div class="app-ticket-center">
          <strong>GUPTA GENERAL STORE</strong><br>
          Shop 12, Main Market, Mumbai<br>
          Ph: 918551010291
        </div>
        <div class="app-ticket-divider"></div>
        <div class="app-ticket-row">
          <span>Bill No: #P-1042</span>
          <span>Date: 05/08/2026</span>
        </div>
        <div class="app-ticket-row">
          <span>Cust: Walk-in</span>
          <span>Time: 10:42 AM</span>
        </div>
        <div class="app-ticket-double-divider"></div>
        <div class="app-ticket-row" style="font-weight:bold;">
          <span>Item Name  Qty  Rate  Total</span>
        </div>
        <div class="app-ticket-divider"></div>
        <div class="app-ticket-row">
          <span>Tea Powder  2pc  120.  240.00</span>
        </div>
        <div class="app-ticket-row">
          <span>Fresh Milk  3pc   60.  180.00</span>
        </div>
        <div class="app-ticket-row">
          <span>Sugar 1Kg   1pc   45.   45.00</span>
        </div>
        <div class="app-ticket-divider"></div>
        <div class="app-ticket-row">
          <span>Subtotal:</span>
          <span>Rs. 465.00</span>
        </div>
        <div class="app-ticket-row">
          <span>CGST (9%):</span>
          <span>Rs. 35.47</span>
        </div>
        <div class="app-ticket-row">
          <span>SGST (9%):</span>
          <span>Rs. 35.46</span>
        </div>
        <div class="app-ticket-double-divider"></div>
        <div class="app-ticket-row" style="font-weight:bold; font-size:12px;">
          <span>GRAND TOTAL:</span>
          <span>Rs. 465.00</span>
        </div>
        <div class="app-ticket-double-divider"></div>
        <div class="app-ticket-center" style="margin-top:5px;">
          Thank You Visit Again!<br>
          print by Parchiwala
        </div>
      </div>
      <div style="display:flex; gap:8px;">
        <div class="app-btn-action" style="flex:1; margin-top:0; font-size:11px;">📲 WhatsApp PDF</div>
        <div class="app-btn-action" style="flex:1; margin-top:0; font-size:11px; background-color:var(--color-secondary);">🔌 Print Thermal</div>
      </div>
    </div>
    <div class="app-bottom-tabbar">
      <div class="app-tab">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">Home</span>
      </div>
      <div class="app-tab active">
        <span class="tab-icon">🧾</span>
        <span class="tab-label">Billing</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">📦</span>
        <span class="tab-label">Products</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">👥</span>
        <span class="tab-label">Customers</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🏪</span>
        <span class="tab-label">Profile</span>
      </div>
    </div>
  `,
  catalog: `
    <div class="app-top-nav">
      <div class="app-brand-title">
        <span>📦 PRODUCT CATALOG</span>
      </div>
      <div class="app-help-icon">＋</div>
    </div>
    <div class="app-body-container">
      <div style="margin-bottom: 10px; display:flex; gap:6px;">
        <input type="text" placeholder="🔍 Search product catalog..." style="width:100%; padding:8px; border-radius:6px; border:1px solid var(--color-outline); font-size:11px;" value="">
      </div>
      <div class="app-catalog-grid">
        <div class="app-catalog-card">
          <div class="app-catalog-info">
            <h4>Premium Tea Powder</h4>
            <p>SKU: TEA01 • Stock: 48 Pcs</p>
          </div>
          <span class="app-catalog-price">Rs. 120.00</span>
        </div>
        <div class="app-catalog-card">
          <div class="app-catalog-info">
            <h4>Fresh Milk 1L</h4>
            <p>SKU: MLK02 • Stock: 12 Pcs</p>
          </div>
          <span class="app-catalog-price">Rs. 60.00</span>
        </div>
        <div class="app-catalog-card">
          <div class="app-catalog-info">
            <h4>Refined Sugar 1Kg</h4>
            <p>SKU: SGR09 • Stock: 85 Pcs</p>
          </div>
          <span class="app-catalog-price">Rs. 45.00</span>
        </div>
        <div class="app-catalog-card">
          <div class="app-catalog-info">
            <h4>Wheat Flour 5Kg</h4>
            <p>SKU: FLR04 • Stock: 20 Pcs</p>
          </div>
          <span class="app-catalog-price">Rs. 210.00</span>
        </div>
      </div>
    </div>
    <div class="app-bottom-tabbar">
      <div class="app-tab">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">Home</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🧾</span>
        <span class="tab-label">Billing</span>
      </div>
      <div class="app-tab active">
        <span class="tab-icon">📦</span>
        <span class="tab-label">Products</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">👥</span>
        <span class="tab-label">Customers</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🏪</span>
        <span class="tab-label">Profile</span>
      </div>
    </div>
  `,
  customers: `
    <div class="app-top-nav">
      <div class="app-brand-title">
        <span>👥 CUSTOMER DIRECTORY</span>
      </div>
      <div class="app-help-icon">＋</div>
    </div>
    <div class="app-body-container">
      <div class="app-customer-card">
        <div class="app-customer-name">Ramesh Sharma</div>
        <div class="app-customer-phone">📞 +91 98123 45678</div>
        <div style="display:flex; justify-content:space-between; margin-top:6px; font-size:10px; color:var(--color-primary);">
          <span>Bills: 12</span>
          <span class="app-status-badge app-status-paid">Clear Balance</span>
        </div>
      </div>
      <div class="app-customer-card" style="border-left: 3px solid var(--color-warning);">
        <div class="app-customer-name">Anjali Verma</div>
        <div class="app-customer-phone">📞 +91 8551010291</div>
        <div style="display:flex; justify-content:space-between; margin-top:6px; font-size:10px;">
          <span>Bills: 5</span>
          <span class="app-status-badge" style="background-color: rgba(230, 126, 34, 0.15); color: var(--color-warning);">Rs. 1,250.00 Udhar Due</span>
        </div>
      </div>
      <div class="app-customer-card">
        <div class="app-customer-name">Karan Johar</div>
        <div class="app-customer-phone">📞 +91 99887 76655</div>
        <div style="display:flex; justify-content:space-between; margin-top:6px; font-size:10px; color:var(--color-primary);">
          <span>Bills: 21</span>
          <span class="app-status-badge app-status-paid">Clear Balance</span>
        </div>
      </div>
    </div>
    <div class="app-bottom-tabbar">
      <div class="app-tab">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">Home</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🧾</span>
        <span class="tab-label">Billing</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">📦</span>
        <span class="tab-label">Products</span>
      </div>
      <div class="app-tab active">
        <span class="tab-icon">👥</span>
        <span class="tab-label">Customers</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🏪</span>
        <span class="tab-label">Profile</span>
      </div>
    </div>
  `,
  security: `
    <div class="app-top-nav">
      <div class="app-brand-title">
        <span>🔒 BACKUP & DATA PRIVACY</span>
      </div>
      <div class="app-help-icon">?</div>
    </div>
    <div class="app-body-container">
      <div class="app-dash-card" style="margin-bottom: 12px;">
        <span class="app-dash-card-label">Database Encryption</span>
        <div style="font-size:12px; font-weight:700; color:var(--color-success); margin-top:4px;">✓ 100% Offline Local Device Storage</div>
        <p style="font-size:10px; color:var(--color-on-surface-variant); margin-top:4px;">No cloud leaks or third-party servers.</p>
      </div>
      <div class="app-btn-action" style="background-color: var(--color-primary); margin-bottom: 8px;">
        💾 Export Full JSON Backup
      </div>
      <div class="app-btn-action" style="background-color: transparent; border:1px solid var(--color-outline); color:var(--color-on-surface);">
        📥 Restore Database File
      </div>
    </div>
    <div class="app-bottom-tabbar">
      <div class="app-tab">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">Home</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">🧾</span>
        <span class="tab-label">Billing</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">📦</span>
        <span class="tab-label">Products</span>
      </div>
      <div class="app-tab">
        <span class="tab-icon">👥</span>
        <span class="tab-label">Customers</span>
      </div>
      <div class="app-tab active">
        <span class="tab-icon">🏪</span>
        <span class="tab-label">Profile</span>
      </div>
    </div>
  `
};

// 2. Active Screen Swapping Function
function switchScreen(screenName) {
  const tabs = document.querySelectorAll('.screen-tab');
  tabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.id === `tab-${screenName}`) {
      tab.classList.add('active');
    }
  });

  const screenContent = document.getElementById('phone-screen-content');
  if (screenContent && screenTemplates[screenName]) {
    screenContent.innerHTML = screenTemplates[screenName];
  }
}

// 3. Simulator Inventory Data
const simInventory = [
  { id: 'item1', name: 'Premium Tea Powder', price: 120.0, unit: 'pcs', active: true, count: 2 },
  { id: 'item2', name: 'Fresh Milk 1L', price: 60.0, unit: 'pcs', active: true, count: 3 },
  { id: 'item3', name: 'Refined Sugar 1Kg', price: 45.0, unit: 'pcs', active: true, count: 1 },
  { id: 'item4', name: 'Wheat Flour 5Kg', price: 210.0, unit: 'pcs', active: false, count: 1 },
  { id: 'item5', name: 'Basmati Rice 1Kg', price: 95.0, unit: 'pcs', active: false, count: 1 },
  { id: 'item6', name: 'Parle-G Biscuit Small', price: 10.0, unit: 'pcs', active: false, count: 1 },
  { id: 'item7', name: 'Instant Coffee 100g', price: 180.0, unit: 'pcs', active: false, count: 1 }
];

// Initialize simulator items checklist
function initSimulatorItems() {
  const container = document.getElementById('sim-items-container');
  if (!container) return;

  container.innerHTML = '';
  simInventory.forEach((item) => {
    const row = document.createElement('div');
    row.className = `sim-item-row ${item.active ? 'selected' : ''}`;
    row.id = `sim-row-${item.id}`;

    row.innerHTML = `
      <div class="sim-item-info">
        <input type="checkbox" class="sim-item-checkbox" id="check-${item.id}" ${item.active ? 'checked' : ''} onchange="toggleSimItem('${item.id}')">
        <label for="check-${item.id}" class="sim-item-name">${item.name}</label>
        <span class="sim-item-price">Rs. ${item.price.toFixed(2)}</span>
      </div>
      <div class="sim-item-counter" id="counter-${item.id}">
        <button class="counter-btn" onclick="updateItemCount('${item.id}', -1)">-</button>
        <span class="counter-val" id="val-${item.id}">${item.count}</span>
        <button class="counter-btn" onclick="updateItemCount('${item.id}', 1)">+</button>
      </div>
    `;

    container.appendChild(row);
  });
}

// Toggle active state of simulator item
function toggleSimItem(itemId) {
  const item = simInventory.find(i => i.id === itemId);
  if (!item) return;

  item.active = !item.active;

  const row = document.getElementById(`sim-row-${itemId}`);
  const checkbox = document.getElementById(`check-${itemId}`);

  if (item.active) {
    row.classList.add('selected');
    checkbox.checked = true;
  } else {
    row.classList.remove('selected');
    checkbox.checked = false;
  }
}

// Increment / Decrement simulator item count
function updateItemCount(itemId, delta) {
  const item = simInventory.find(i => i.id === itemId);
  if (!item || !item.active) return;

  item.count += delta;
  if (item.count < 1) item.count = 1;

  const counterVal = document.getElementById(`val-${itemId}`);
  if (counterVal) {
    counterVal.innerText = item.count;
  }
}

// 4. Web Audio API synthesized printing sound
function playPrintSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const playLineBeep = (time, duration, frequency, type = 'square') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, time);
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.4, time + duration);

      gain.gain.setValueAtTime(0.04, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(time);
      osc.stop(time + duration);
    };

    const startTime = ctx.currentTime;
    let timeOffset = 0;

    for (let i = 0; i < 28; i++) {
      const lineDuration = 0.08;
      const spacing = 0.1;
      const playTime = startTime + timeOffset;

      playLineBeep(playTime, 0.01, 80, 'sine');
      playLineBeep(playTime + 0.01, lineDuration - 0.02, Math.random() * 200 + 400, 'square');

      timeOffset += spacing;
    }
  } catch (e) {
    console.log("Audio playback", e);
  }
}

// 5. Thermal Receipt Formatting Helpers
function centerText(text, width) {
  if (text.length >= width) return text.substring(0, width);
  const padding = Math.floor((width - text.length) / 2);
  return ' '.repeat(padding) + text + ' '.repeat(width - text.length - padding);
}

function formatRow(leftText, rightText, width) {
  const spaceCount = width - (leftText.length + rightText.length);
  if (spaceCount <= 0) {
    const truncatedLeft = leftText.substring(0, width - rightText.length - 2) + '..';
    const spaces = width - (truncatedLeft.length + rightText.length);
    return truncatedLeft + ' '.repeat(spaces > 0 ? spaces : 1) + rightText;
  }
  return leftText + ' '.repeat(spaceCount) + rightText;
}

function wrapText(text, width) {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + word).length >= width) {
      lines.push(currentLine.trim());
      currentLine = word + ' ';
    } else {
      currentLine += word + ' ';
    }
  }
  if (currentLine.trim()) {
    lines.push(currentLine.trim());
  }
  return lines;
}

function formatTabularRow(name, qty, rate, total, width) {
  let nameWidth = 12;
  let qtyWidth = 5;
  let rateWidth = 7;
  let totalWidth = 8;

  if (width === 48) {
    nameWidth = 24;
    qtyWidth = 6;
    rateWidth = 8;
    totalWidth = 10;
  }

  const namePart = name.padEnd(nameWidth, ' ').substring(0, nameWidth);
  const qtyPart = qty.padStart(qtyWidth, ' ').substring(0, qtyWidth);
  const ratePart = rate.padStart(rateWidth, ' ').substring(0, rateWidth);
  const totalPart = total.padStart(totalWidth, ' ').substring(0, totalWidth);

  return namePart + qtyPart + ratePart + totalPart;
}

// 6. Compile and Print Simulated Receipt
function handleSimulatePrint() {
  const printWidthVal = document.getElementById('sim-print-width').value;
  const isGstVal = document.getElementById('sim-gst-enabled').value === 'yes';
  const shopNameVal = document.getElementById('sim-shop-name').value || 'MY BILLING STORE';
  const addressVal = document.getElementById('sim-shop-address').value || 'SHOP ADDRESS';
  const phoneVal = document.getElementById('sim-shop-phone').value || '0000000000';
  const customerVal = document.getElementById('sim-customer').value || 'Walk-in Customer';
  const payModeVal = document.getElementById('sim-pay-mode').value || 'Cash';
  const sloganVal = document.getElementById('sim-slogan').value || 'Thank You Visit Again!';

  const width = printWidthVal === '80mm' ? 48 : 32;

  const billedItems = simInventory.filter(item => item.active);

  if (billedItems.length === 0) {
    alert("Please select at least one item to bill.");
    return;
  }

  const printButton = document.getElementById('btn-simulate-print');
  const printerBody = document.querySelector('.printer-visual-body');
  const ledStatus = document.getElementById('led-status');
  const receiptContainer = document.getElementById('printed-receipt-container');

  printButton.disabled = true;
  printButton.innerHTML = `<span class="icon">⌛</span> Printing Receipt...`;

  playPrintSound();

  printerBody.classList.add('printing');

  ledStatus.className = 'led led-status blinking-orange';

  receiptContainer.classList.remove('printed');
  receiptContainer.classList.remove('torn');
  receiptContainer.style.maxHeight = '0px';
  receiptContainer.innerHTML = `<div class="receipt-loading-line">Formatting ESC/POS paper...</div>`;

  const billLines = [];

  // Header
  billLines.push(centerText(shopNameVal.toUpperCase(), width));
  const wrappedAddress = wrapText(addressVal, width);
  wrappedAddress.forEach(addrLine => billLines.push(centerText(addrLine, width)));
  billLines.push(centerText(`Ph: ${phoneVal}`, width));

  if (isGstVal) {
    billLines.push(centerText(`GSTIN: 27AAPCP1024F1Z0`, width));
  }

  billLines.push('-'.repeat(width));

  // Invoice Meta
  const randomInv = Math.floor(Math.random() * 9000) + 1000;
  billLines.push(`Bill No: P-${randomInv}`);

  const now = new Date();
  const dateStr = now.toLocaleDateString();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  billLines.push(`Date: ${dateStr} ${timeStr}`);
  billLines.push(`Cust: ${customerVal}`);
  billLines.push('='.repeat(width));

  // Items Header
  billLines.push(formatTabularRow('Item Name', 'Qty', 'Rate', 'Total', width));
  billLines.push('-'.repeat(width));

  // Items
  let subtotal = 0;
  billedItems.forEach(item => {
    const itemTotal = item.price * item.count;
    subtotal += itemTotal;

    const qtyStr = `${item.count} pc`;
    const rateStr = item.price.toFixed(2);
    const totalStr = itemTotal.toFixed(2);

    billLines.push(formatTabularRow(item.name, qtyStr, rateStr, totalStr, width));
  });

  billLines.push('-'.repeat(width));

  // Totals
  let grandTotal = subtotal;
  let cgst = 0;
  let sgst = 0;

  if (isGstVal) {
    const baseAmount = subtotal / 1.18;
    const gstTotal = subtotal - baseAmount;
    cgst = gstTotal / 2;
    sgst = gstTotal / 2;

    billLines.push(formatRow('Base Amount:', baseAmount.toFixed(2), width));
    billLines.push(formatRow('CGST (9%):', cgst.toFixed(2), width));
    billLines.push(formatRow('SGST (9%):', sgst.toFixed(2), width));
  } else {
    billLines.push(formatRow('Subtotal:', subtotal.toFixed(2), width));
  }

  billLines.push('='.repeat(width));
  billLines.push(formatRow('GRAND TOTAL:', `Rs ${grandTotal.toFixed(2)}`, width));
  billLines.push('='.repeat(width));

  billLines.push(`Pay Mode: ${payModeVal}`);
  billLines.push(`Status:   ${payModeVal === 'Udhar (Credit)' ? 'UDHAR (DUE)' : 'PAID'}`);
  billLines.push('-'.repeat(width));

  // Slogan & Footer
  const wrappedSlogan = wrapText(sloganVal, width);
  wrappedSlogan.forEach(slogLine => billLines.push(centerText(slogLine, width)));

  billLines.push('');
  billLines.push(centerText('print by Parchiwala', width));
  billLines.push(centerText('||||| ||||||| |||||| |||||', width));
  billLines.push('');
  billLines.push('');

  const finalReceiptHTML = `
    <pre style="margin: 0; white-space: pre-wrap; font-family: inherit; font-size: inherit; text-align: left;">${billLines.join('\n')}</pre>
    <div style="text-align: center; font-size: 8px; margin-top: 10px; color: #888; border-top: 1px dotted #ccc; padding-top: 5px;">
      ✂️ CLICK RECEIPT TO TEAR OFF
    </div>
  `;

  setTimeout(() => {
    printerBody.classList.remove('printing');
    ledStatus.className = 'led led-status active-blue';

    receiptContainer.innerHTML = finalReceiptHTML;
    receiptContainer.classList.add('printed');
    receiptContainer.style.maxHeight = '900px';

    printButton.disabled = false;
    printButton.innerHTML = `<span class="icon">🔌</span> Print Bill Now`;
  }, 2800);
}

// 7. Tear paper mechanism
function setupTearMechanism() {
  const receiptContainer = document.getElementById('printed-receipt-container');
  if (!receiptContainer) return;

  receiptContainer.addEventListener('click', () => {
    if (!receiptContainer.classList.contains('printed')) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      }
    } catch (e) { }

    receiptContainer.classList.add('torn');

    setTimeout(() => {
      receiptContainer.classList.remove('printed');
      receiptContainer.classList.remove('torn');
      receiptContainer.style.maxHeight = '0px';
      receiptContainer.innerHTML = '';

      const ledStatus = document.getElementById('led-status');
      ledStatus.className = 'led led-status';
    }, 600);
  });
}

// 8. Launch Waitlist Signup Handling (Option 1: Direct Google Forms Submission + Local Backup)
// Paste your Google Form Action URL & entry IDs here:
const GOOGLE_FORM_ACTION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdmIJNSo8SHlAh53ykY_81jLxWM8EuWmXT00TzlazhT3PBjAw/formResponse";
const GOOGLE_FORM_NAME_ENTRY_ID = "entry.689769961";
const GOOGLE_FORM_EMAIL_ENTRY_ID = "entry.671495019";
const GOOGLE_FORM_PHONE_ENTRY_ID = "entry.1055877175";
const GOOGLE_FORM_MESSAGE_ENTRY_ID = "entry.1667807850"; // e.g. "entry.11223344" (Paste your Google Form entry ID for 'How Can We Help You' text area)

// Dual-Layer Google Forms Submission Helper (Rock-solid logging across all browsers & extensions)
async function sendToGoogleForm(dataObj) {
  if (!GOOGLE_FORM_ACTION_URL || GOOGLE_FORM_ACTION_URL.trim() === "") return;

  let postUrl = GOOGLE_FORM_ACTION_URL.trim();
  if (postUrl.includes('/viewform')) {
    postUrl = postUrl.replace('/viewform', '/formResponse');
  }

  const payload = {
    [GOOGLE_FORM_NAME_ENTRY_ID || 'entry.689769961']: dataObj.name || 'Merchant',
    [GOOGLE_FORM_EMAIL_ENTRY_ID || 'entry.671495019']: dataObj.email || '',
    [GOOGLE_FORM_PHONE_ENTRY_ID || 'entry.1055877175']: dataObj.phone || '',
    [GOOGLE_FORM_MESSAGE_ENTRY_ID || 'entry.1667807850']: dataObj.message || (dataObj.type === 'waitlist' ? 'Early Access Waitlist Signup' : 'Contact Us Inquiry'),
    'fvv': '1',
    'pageHistory': '0',
    'fbzx': '5964130125805128832'
  };

  // 1. Dispatch via Fetch URLSearchParams (application/x-www-form-urlencoded)
  try {
    const params = new URLSearchParams();
    for (const key in payload) {
      if (payload[key] !== undefined && payload[key] !== null) {
        params.append(key, payload[key]);
      }
    }

    await fetch(postUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });
    return; // Successfully sent via fetch, return to prevent duplicate submission
  } catch (e) {
    console.warn('Fetch submission notice, attempting iframe fallback:', e);
  }

  // 2. Fallback: Dispatch via Hidden Form + iframe if fetch fails
  try {
    const uniqueId = 'gform-iframe-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    const iframe = document.createElement('iframe');
    iframe.id = uniqueId;
    iframe.name = uniqueId;
    iframe.style.display = 'none';
    document.body.appendChild(iframe);

    const tempForm = document.createElement('form');
    tempForm.action = postUrl;
    tempForm.method = 'POST';
    tempForm.target = uniqueId;
    tempForm.style.display = 'none';

    for (const key in payload) {
      if (payload[key] !== undefined && payload[key] !== null) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = payload[key];
        tempForm.appendChild(input);
      }
    }

    document.body.appendChild(tempForm);
    tempForm.submit();

    setTimeout(() => {
      tempForm.remove();
      iframe.remove();
    }, 2000);
  } catch (e) {
    console.warn('Iframe submission notice:', e);
  }
}

// Modal Success Popup Handler
function showSuccessModal(title, message) {
  const existing = document.getElementById('parchiwala-success-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'parchiwala-success-modal';
  modal.className = 'success-modal-overlay';
  modal.innerHTML = `
    <div class="success-modal-card">
      <div class="success-icon-circle">✓</div>
      <h3>${title}</h3>
      <p>${message}</p>
      <button class="btn btn-primary" onclick="closeSuccessModal()">Great, Thank You!</button>
    </div>
  `;

  document.body.appendChild(modal);

  setTimeout(() => {
    modal.classList.add('active');
  }, 10);
}

function closeSuccessModal() {
  const modal = document.getElementById('parchiwala-success-modal');
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
  }
}

function setupWaitlistForm() {
  const form = document.getElementById('waitlist-signup-form');
  const feedback = document.getElementById('waitlist-feedback');
  const submitBtn = document.getElementById('btn-submit-waitlist');

  if (!form || !feedback) return;

  let isSubmitting = false;

  const handleWaitlistSubmit = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (isSubmitting) return;
    isSubmitting = true;

    const nameInput = document.getElementById('waitlist-name');
    const emailInput = document.getElementById('waitlist-email');
    const phoneInput = document.getElementById('waitlist-phone');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';

    if (!name || !phone) {
      feedback.className = 'form-feedback-message form-feedback-error';
      feedback.innerText = '⚠️ Please enter your Full Name and 10-digit Mobile Number.';
      isSubmitting = false;
      return;
    }

    const origBtnText = submitBtn ? submitBtn.innerText : 'Register for Early Access';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = '⏳ Submitting...';
    }

    feedback.className = 'form-feedback-message';
    feedback.innerText = '⏳ Registering your shop...';

    const signupData = { name, email, phone, type: 'waitlist', timestamp: new Date().toISOString() };

    // 1. Save locally
    const signups = JSON.parse(localStorage.getItem('parchiwala_waitlist') || '[]');
    signups.push(signupData);
    localStorage.setItem('parchiwala_waitlist', JSON.stringify(signups));

    // 2. Post to Google Form
    await sendToGoogleForm(signupData);

    setTimeout(() => {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = origBtnText;
      }
      feedback.className = 'form-feedback-message form-feedback-success';
      feedback.innerText = `✅ Registration Recorded! Early launch & free shipping reserved for ${phone}.`;

      showSuccessModal(
        'Registration Successful! 🎉',
        `Thank you <strong>${name}</strong>! Your Early Access registration has been recorded successfully. Free shipping and early launch offer are reserved for <strong>${phone}</strong>.`
      );

      form.reset();
    }, 500);
  };

  form.addEventListener('submit', handleWaitlistSubmit);
}

// 8.1 Contact Us Form Handling
function setupContactForm() {
  const form = document.getElementById('contact-us-form');
  const feedback = document.getElementById('contact-feedback');
  const submitBtn = document.getElementById('btn-submit-contact');

  if (!form || !feedback) return;

  let isSubmitting = false;

  const handleContactSubmit = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (isSubmitting) return;
    isSubmitting = true;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const phoneInput = document.getElementById('contact-phone');
    const messageInput = document.getElementById('contact-message');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !phone) {
      feedback.className = 'form-feedback-message form-feedback-error';
      feedback.innerText = '⚠️ Please enter your Full Name and Mobile Number.';
      isSubmitting = false;
      return;
    }

    const origBtnText = submitBtn ? submitBtn.innerText : 'Submit';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = '⏳ Submitting...';
    }

    feedback.className = 'form-feedback-message';
    feedback.innerText = '⏳ Submitting message...';

    const contactData = { name, email, phone, message, type: 'contact', timestamp: new Date().toISOString() };

    // 1. Save locally
    const inquiries = JSON.parse(localStorage.getItem('parchiwala_inquiries') || '[]');
    inquiries.push(contactData);
    localStorage.setItem('parchiwala_inquiries', JSON.stringify(inquiries));

    // 2. Post to Google Form
    await sendToGoogleForm(contactData);

    setTimeout(() => {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = origBtnText;
      }
      feedback.className = 'form-feedback-message form-feedback-success';
      feedback.innerText = `✅ Thank you ${name}! Your message has been submitted successfully.`;

      showSuccessModal(
        'Submission Successful! 🎉',
        `Thank you <strong>${name}</strong>! Your message has been submitted successfully. Our support team will get back to you on <strong>${phone || email}</strong> shortly!`
      );

      form.reset();
    }, 500);
  };

  form.addEventListener('submit', handleContactSubmit);
}

// 9. Mobile Navbar Toggle & Dropdown Setup
function setupNavbarToggle() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu-bar');

  if (!toggle || !navMenu) return;

  // Hamburger menu toggle
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Mobile Dropdown Accordion handling
  const dropdowns = document.querySelectorAll('.nav-dropdown');
  dropdowns.forEach(dropdown => {
    const btn = dropdown.querySelector('.dropdown-toggle');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      // On mobile or touch devices, toggle accordion
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();

        const isActive = dropdown.classList.toggle('active');
        btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');

        // Close sibling dropdowns
        dropdowns.forEach(other => {
          if (other !== dropdown) {
            other.classList.remove('active');
            const otherBtn = other.querySelector('.dropdown-toggle');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
    });
  });

  // Close mobile drawer when clicking nav links or dropdown links
  const closeLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item, .dropdown-item-simple');
  closeLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navMenu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        dropdowns.forEach(d => {
          d.classList.remove('active');
          const btn = d.querySelector('.dropdown-toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  });

  // Global click outside to close mobile drawer & dropdowns
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !toggle.contains(e.target)) {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Escape key to dismiss menus
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navMenu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      dropdowns.forEach(d => {
        d.classList.remove('active');
        const btn = d.querySelector('.dropdown-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

// 10. PDF Sample Reports Dynamic Handler
const pdfReportTemplates = {
  summary: `
    <div class="pdf-table-wrapper" tabindex="0" role="region" aria-label="Summary sales report table">
    <table class="pdf-table">
      <thead>
        <tr>
          <th>BILL #</th>
          <th>DATE</th>
          <th>CUSTOMER</th>
          <th>STATUS</th>
          <th style="text-align:right;">GRAND TOTAL</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>INV-2026-0016</td><td>05/08/2026</td><td>Ramesh Kumar</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 1150.00</td></tr>
        <tr><td>INV-2026-0015</td><td>05/08/2026</td><td>Walkin-customer</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 830.00</td></tr>
        <tr><td>INV-2026-0014</td><td>04/08/2026</td><td>Suresh Sharma</td><td><span class="pdf-badge-unpaid">UNPAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 900.00</td></tr>
        <tr><td>INV-2026-0013</td><td>04/08/2026</td><td>Priya Patel</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 1420.00</td></tr>
        <tr><td>INV-2026-0012</td><td>03/08/2026</td><td>Walkin-customer</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 670.00</td></tr>
        <tr><td>INV-2026-0011</td><td>03/08/2026</td><td>Amit Verma</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 2100.00</td></tr>
        <tr><td>INV-2026-0010</td><td>02/08/2026</td><td>Walkin-customer</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 980.00</td></tr>
        <tr><td>INV-2026-0009</td><td>01/08/2026</td><td>Rajesh Gupta</td><td><span class="pdf-badge-paid">PAID</span></td><td style="text-align:right; font-weight:bold;">Rs. 1350.00</td></tr>
      </tbody>
    </table>
    </div>
  `,
  detailed: `
    <div class="pdf-detailed-list">
      <div class="pdf-inv-card">
        <div class="pdf-inv-card-header">
          <div><strong class="pdf-inv-id">INV-2026-0016</strong> <span class="pdf-inv-date">05/08/2026</span> <span class="pdf-inv-cust">Cust: Ramesh Kumar</span></div>
          <div><span class="pdf-badge-paid">PAID</span> <strong class="pdf-inv-total">Rs. 1150.00</strong></div>
        </div>
        <div class="pdf-table-wrapper" tabindex="0" role="region" aria-label="Invoice INV-2026-0016 items">
        <table class="pdf-inner-table">
          <thead>
            <tr><th>Product Item</th><th>Qty / Unit</th><th>Unit Rate</th><th>GST %</th><th style="text-align:right;">Total</th></tr>
          </thead>
          <tbody>
            <tr><td>Basmati Rice 5kg</td><td>1 Pcs</td><td>Rs. 450.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 450.00</td></tr>
            <tr><td>Sunflower Cooking Oil 1L</td><td>2 Pcs</td><td>Rs. 160.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 320.00</td></tr>
            <tr><td>Whole Wheat Atta 10kg</td><td>1 Pcs</td><td>Rs. 380.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 380.00</td></tr>
          </tbody>
        </table>
        </div>
      </div>

      <div class="pdf-inv-card">
        <div class="pdf-inv-card-header">
          <div><strong class="pdf-inv-id">INV-2026-0015</strong> <span class="pdf-inv-date">05/08/2026</span> <span class="pdf-inv-cust">Cust: Walkin-customer</span></div>
          <div><span class="pdf-badge-paid">PAID</span> <strong class="pdf-inv-total">Rs. 830.00</strong></div>
        </div>
        <div class="pdf-table-wrapper" tabindex="0" role="region" aria-label="Invoice INV-2026-0015 items">
        <table class="pdf-inner-table">
          <thead>
            <tr><th>Product Item</th><th>Qty / Unit</th><th>Unit Rate</th><th>GST %</th><th style="text-align:right;">Total</th></tr>
          </thead>
          <tbody>
            <tr><td>Toor Dal 1kg</td><td>2 Pcs</td><td>Rs. 150.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 300.00</td></tr>
            <tr><td>Amul Butter 500g</td><td>1 Pcs</td><td>Rs. 275.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 275.00</td></tr>
            <tr><td>Sugar 2kg</td><td>2 Pcs</td><td>Rs. 90.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 180.00</td></tr>
            <tr><td>Tata Salt 1kg</td><td>2 Pcs</td><td>Rs. 28.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 75.00</td></tr>
          </tbody>
        </table>
        </div>
      </div>

      <div class="pdf-inv-card">
        <div class="pdf-inv-card-header">
          <div><strong class="pdf-inv-id">INV-2026-0014</strong> <span class="pdf-inv-date">04/08/2026</span> <span class="pdf-inv-cust">Cust: Suresh Sharma</span></div>
          <div><span class="pdf-badge-unpaid">UNPAID</span> <strong class="pdf-inv-total">Rs. 900.00</strong></div>
        </div>
        <div class="pdf-table-wrapper" tabindex="0" role="region" aria-label="Invoice INV-2026-0014 items">
        <table class="pdf-inner-table">
          <thead>
            <tr><th>Product Item</th><th>Qty / Unit</th><th>Unit Rate</th><th>GST %</th><th style="text-align:right;">Total</th></tr>
          </thead>
          <tbody>
            <tr><td>Basmati Rice 5kg</td><td>1 Pcs</td><td>Rs. 450.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 450.00</td></tr>
            <tr><td>Whole Wheat Atta 10kg</td><td>1 Pcs</td><td>Rs. 380.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 380.00</td></tr>
            <tr><td>Tata Salt 1kg</td><td>2 Pcs</td><td>Rs. 35.00</td><td>0%</td><td style="text-align:right; font-weight:bold;">Rs. 70.00</td></tr>
          </tbody>
        </table>
        </div>
      </div>
    </div>
  `
};

function toggleReportView(reportType) {
  const btnSummary = document.getElementById('btn-report-summary');
  const btnDetailed = document.getElementById('btn-report-detailed');
  const heading = document.getElementById('pdf-report-type-heading');
  const contentBody = document.getElementById('pdf-doc-content-body');

  if (!btnSummary || !btnDetailed) return;

  if (reportType === 'summary') {
    btnSummary.classList.add('active');
    btnDetailed.classList.remove('active');
    if (heading) heading.innerText = 'INVOICES SALES REPORT (ALL - ALL)';
  } else {
    btnDetailed.classList.add('active');
    btnSummary.classList.remove('active');
    if (heading) heading.innerText = 'INVOICES SALES REPORT (ALL - ALL) (DETAILED PRODUCTS BREAKDOWN)';
  }

  if (contentBody && pdfReportTemplates[reportType]) {
    contentBody.innerHTML = pdfReportTemplates[reportType];
  }
}

// Global page initialization
window.addEventListener('DOMContentLoaded', () => {
  switchScreen('dashboard');
  initSimulatorItems();

  const printBtn = document.getElementById('btn-simulate-print');
  if (printBtn) {
    printBtn.addEventListener('click', handleSimulatePrint);
  }

  setupTearMechanism();
  setupWaitlistForm();
  setupContactForm();
  setupNavbarToggle();
  toggleReportView('summary');
});

