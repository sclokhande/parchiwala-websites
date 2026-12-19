/**
 * Parchiwala - RM (Restaurant Manager POS) Website Interactions
 * Features:
 * - Interactive Live Restaurant POS Simulator (Tables, Menu, Real-time Tax, KOT & Thermal Receipt generation)
 * - Interactive Hero Terminal Mockup
 * - Mobile Navigation Toggle
 * - FAQ Accordion
 * - Demo Request Modal with Validation
 * - Smooth Section Scrolling with Offset
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSimulator();
  initHeroTerminal();
  initFaqAccordion();
  initDemoModal();
  initSmoothScroll();
});

/* ==========================================================================
   1. Navigation & Smooth Scroll
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.background = 'rgba(7, 10, 18, 0.95)';
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
      navbar.style.background = 'rgba(7, 10, 18, 0.82)';
      navbar.style.boxShadow = 'none';
    }
  });

  if (toggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navMenu.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = 85;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // If clicking Try Live Simulator, trigger glowing highlight
        if (targetId === '#simulator') {
          const simCard = document.querySelector('.simulator-container');
          if (simCard) {
            simCard.classList.remove('pulse-highlight');
            void simCard.offsetWidth; // trigger reflow
            simCard.classList.add('pulse-highlight');
          }
        }
      }
    });
  });
}

/* ==========================================================================
   2. Interactive Live POS & Thermal Receipt Simulator
   ========================================================================== */
function initSimulator() {
  const MENU_ITEMS = [
    { id: 'm1', name: 'Paneer Butter Masala', price: 280, category: 'Main' },
    { id: 'm2', name: 'Chicken Biryani (Dum)', price: 340, category: 'Rice' },
    { id: 'm3', name: 'Tandoori Roti (Butter)', price: 35, category: 'Breads' },
    { id: 'm4', name: 'Garlic Naan', price: 65, category: 'Breads' },
    { id: 'm5', name: 'Cold Coffee with Ice Cream', price: 140, category: 'Beverages' },
    { id: 'm6', name: 'Crispy Corn Salt & Pepper', price: 210, category: 'Starters' }
  ];

  let currentTable = 'Table 4';
  let currentDocType = 'BILL'; // 'BILL' or 'KOT'
  let cart = [
    { id: 'm1', name: 'Paneer Butter Masala', price: 280, qty: 1 },
    { id: 'm4', name: 'Garlic Naan', price: 65, qty: 2 }
  ];

  const menuContainer = document.getElementById('sim-menu-grid');
  const tableButtons = document.querySelectorAll('.sim-table-btn');
  const receiptContainer = document.getElementById('sim-receipt-display');
  const btnPrintBill = document.getElementById('sim-btn-bill');
  const btnSendKot = document.getElementById('sim-btn-kot');
  const btnClearCart = document.getElementById('sim-btn-clear');
  const toastContainer = document.getElementById('sim-action-toast');

  function showSimToast(message, type = 'success') {
    if (!toastContainer) return;
    toastContainer.textContent = message;
    toastContainer.className = `sim-toast-banner show ${type}`;
    setTimeout(() => {
      toastContainer.className = 'sim-toast-banner';
    }, 2800);
  }

  function renderMenuCards() {
    if (!menuContainer) return;

    menuContainer.innerHTML = MENU_ITEMS.map(item => {
      const inCart = cart.find(c => c.id === item.id);
      const qty = inCart ? inCart.qty : 0;

      return `
        <div class="sim-item-card ${qty > 0 ? 'has-qty' : ''}" data-id="${item.id}">
          <div class="sim-item-info">
            <h5>${item.name}</h5>
            <span>₹${item.price}</span>
          </div>
          ${qty > 0 ? `
            <div class="sim-qty-controls">
              <button class="sim-qty-btn sim-qty-minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
              <span class="sim-qty-val">${qty}</span>
              <button class="sim-qty-btn sim-qty-plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          ` : `
            <button class="sim-add-btn sim-qty-plus" data-id="${item.id}">+ Add</button>
          `}
        </div>
      `;
    }).join('');

    // Attach quantity event listeners
    menuContainer.querySelectorAll('.sim-qty-plus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const item = MENU_ITEMS.find(m => m.id === id);
        if (!item) return;

        const cartItem = cart.find(c => c.id === id);
        if (cartItem) {
          cartItem.qty += 1;
        } else {
          cart.push({ ...item, qty: 1 });
        }
        showSimToast(`✓ Added ${item.name}`);
        renderMenuCards();
        renderReceipt(currentDocType, true);
      });
    });

    menuContainer.querySelectorAll('.sim-qty-minus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const cartIndex = cart.findIndex(c => c.id === id);
        if (cartIndex > -1) {
          if (cart[cartIndex].qty > 1) {
            cart[cartIndex].qty -= 1;
          } else {
            cart.splice(cartIndex, 1);
          }
        }
        renderMenuCards();
        renderReceipt(currentDocType, true);
      });
    });
  }

  // Table Selector buttons
  tableButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tableButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTable = btn.getAttribute('data-table') || 'Table 4';
      showSimToast(`Switched active order to ${currentTable}`);
      renderReceipt(currentDocType, true);
    });
  });

  // Toggle buttons
  function updateButtonStyles() {
    if (btnPrintBill && btnSendKot) {
      if (currentDocType === 'BILL') {
        btnPrintBill.className = 'btn btn-primary btn-sm';
        btnSendKot.className = 'btn btn-secondary btn-sm';
      } else {
        btnSendKot.className = 'btn btn-primary btn-sm';
        btnPrintBill.className = 'btn btn-secondary btn-sm';
      }
    }
  }

  if (btnPrintBill) {
    btnPrintBill.addEventListener('click', () => {
      currentDocType = 'BILL';
      updateButtonStyles();
      showSimToast(`🖨️ Customer Bill (80mm) generated for ${currentTable}!`);
      renderReceipt('BILL', true);
    });
  }

  if (btnSendKot) {
    btnSendKot.addEventListener('click', () => {
      currentDocType = 'KOT';
      updateButtonStyles();
      showSimToast(`🍳 KOT sent to Kitchen Station over Wi-Fi for ${currentTable}!`);
      renderReceipt('KOT', true);
    });
  }

  if (btnClearCart) {
    btnClearCart.addEventListener('click', () => {
      cart = [];
      showSimToast(`Bill cleared for ${currentTable}`);
      renderMenuCards();
      renderReceipt(currentDocType, true);
    });
  }

  function renderReceipt(type = 'BILL', animate = false) {
    if (!receiptContainer) return;

    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const gstRate = 0.025; // 2.5% CGST + 2.5% SGST = 5%
    const cgst = Math.round(subtotal * gstRate);
    const sgst = Math.round(subtotal * gstRate);
    const grandTotal = subtotal + cgst + sgst;

    let html = '';

    if (type === 'KOT') {
      html = `
        <div class="thermal-paper ${animate ? 'anim-feed' : ''}">
          <div class="receipt-header">
            <h4>*** KITCHEN ORDER TICKET ***</h4>
            <div style="font-weight: bold; font-size: 1.15rem; margin: 6px 0; color: #ff5a1f;">
              ${currentTable.toUpperCase()}
            </div>
            <div class="receipt-meta">
              <span>KOT #: 108</span>
              <span>Server: Captain Rahul</span>
            </div>
            <div class="receipt-meta">
              <span>Date: ${dateStr}</span>
              <span>Time: ${timeStr}</span>
            </div>
          </div>

          <div class="receipt-items-table">
            <div class="row" style="font-weight: bold; border-bottom: 1px solid #111; padding-bottom: 4px;">
              <span>QTY & ITEM</span>
              <span>STATUS</span>
            </div>
            ${cart.length === 0 ? '<div style="text-align:center; padding: 14px; color: #666;">Table order is empty.<br>Tap "+ Add" on items to add!</div>' : 
              cart.map(item => `
                <div class="row" style="margin-top: 6px;">
                  <span><b>[${item.qty}x]</b> ${item.name}</span>
                  <span style="font-size: 0.7rem; background: #eee; padding: 2px 6px; border-radius: 4px; font-weight: bold;">NEW</span>
                </div>
              `).join('')
            }
          </div>

          <div style="text-align: center; font-size: 0.75rem; margin-top: 8px;">
            ** INSTANT LOCAL WI-FI DISPATCH **<br>
            Station: Main Kitchen & Tandoor
          </div>
        </div>
      `;
    } else {
      html = `
        <div class="thermal-paper ${animate ? 'anim-feed' : ''}">
          <div class="receipt-header">
            <h4>PARCHIWALA RESTAURANT</h4>
            <div>FC Road, Deccan, Pune - 411004</div>
            <div>GSTIN: 27AABCP1234F1Z8 • Ph: 98765-43210</div>
            <div style="margin-top: 6px; font-weight: bold; font-size: 0.95rem;">
              ${currentTable.toUpperCase()} • INVOICE #INV-2048
            </div>
            <div class="receipt-meta" style="margin-top: 4px;">
              <span>Date: ${dateStr}</span>
              <span>Time: ${timeStr}</span>
            </div>
          </div>

          <div class="receipt-items-table">
            <div class="row" style="font-weight: bold; border-bottom: 1px solid #111; padding-bottom: 4px;">
              <span>ITEM</span>
              <span>QTY</span>
              <span>AMT</span>
            </div>
            ${cart.length === 0 ? '<div style="text-align:center; padding: 14px; color: #666;">No items on this table.<br>Tap "+ Add" on menu to add items!</div>' :
              cart.map(item => `
                <div class="row" style="margin-top: 4px;">
                  <span>${item.name}</span>
                  <span>${item.qty}</span>
                  <span>₹${item.price * item.qty}</span>
                </div>
              `).join('')
            }
          </div>

          <div class="receipt-totals">
            <div class="row">
              <span>Subtotal:</span>
              <span>₹${subtotal}</span>
            </div>
            <div class="row">
              <span>CGST (2.5%):</span>
              <span>₹${cgst}</span>
            </div>
            <div class="row">
              <span>SGST (2.5%):</span>
              <span>₹${sgst}</span>
            </div>
            <div class="row grand-total">
              <span>TOTAL PAYABLE:</span>
              <span>₹${grandTotal}</span>
            </div>
          </div>

          <div class="receipt-footer">
            <div style="font-weight: bold; margin-bottom: 4px;">SCAN & PAY VIA UPI</div>
            <div style="margin: 8px auto; width: 80px; height: 80px; border: 2px solid #000; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; background: #fff;">
              [ UPI QR CODE ]
            </div>
            <div>Thank You! Visit Again.</div>
            <div style="font-size: 0.65rem; color: #666; margin-top: 4px;">Powered by Parchiwala-RM Offline POS</div>
          </div>
        </div>
      `;
    }

    receiptContainer.innerHTML = html;
  }

  // Initial renders
  renderMenuCards();
  updateButtonStyles();
  renderReceipt('BILL');
}

/* ==========================================================================
   3. Interactive Hero Section POS Terminal Mockup
   ========================================================================== */
function initHeroTerminal() {
  const heroTables = document.querySelectorAll('.pos-mini-table-grid .pos-table-card');
  const heroOrderTitle = document.getElementById('hero-order-table-title');
  const heroBtnKot = document.getElementById('hero-btn-kot');
  const heroBtnBill = document.getElementById('hero-btn-bill');

  heroTables.forEach(table => {
    table.style.cursor = 'pointer';
    table.addEventListener('click', () => {
      heroTables.forEach(t => t.classList.remove('active'));
      table.classList.add('active');
      const tableNum = table.querySelector('.pos-table-num')?.textContent || 'Table 3';
      if (heroOrderTitle) {
        heroOrderTitle.textContent = `${tableNum.toUpperCase()} • ACTIVE DINE-IN`;
      }
    });
  });

  function flashHeroAction(message) {
    const banner = document.getElementById('hero-terminal-feedback');
    if (!banner) return;
    banner.textContent = message;
    banner.style.display = 'block';
    setTimeout(() => {
      banner.style.display = 'none';
    }, 2500);
  }

  if (heroBtnKot) {
    heroBtnKot.addEventListener('click', () => {
      flashHeroAction('🍳 KOT sent to Kitchen over local Wi-Fi!');
    });
  }

  if (heroBtnBill) {
    heroBtnBill.addEventListener('click', () => {
      flashHeroAction('🖨️ Bill sent to 80mm thermal printer!');
    });
  }
}

/* ==========================================================================
   4. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   5. Demo Request Modal
   ========================================================================== */
function initDemoModal() {
  const modal = document.getElementById('demo-modal');
  const openButtons = document.querySelectorAll('.trigger-demo-modal');
  const closeBtn = document.getElementById('modal-close');
  const demoForm = document.getElementById('demo-request-form');

  if (!modal) return;

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  if (demoForm) {
    demoForm.addEventListener('submit', function (e) {
      const submitBtn = document.getElementById('demo-submit-btn');
      const restaurantName = document.getElementById('demo-restaurant')?.value || 'Your Restaurant';
      
      // Prevent double-click submissions
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      // Native form submission sends exactly ONCE to hidden iframe target
      // Display confirmation screen after dispatch
      setTimeout(function () {
        demoForm.innerHTML = `
          <div style="text-align: center; padding: 24px 0;">
            <div style="font-size: 3rem; margin-bottom: 12px;">🎉</div>
            <h4 style="font-size: 1.4rem; margin-bottom: 8px;">Demo Request Received!</h4>
            <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.6;">
              Thank you! Your request has been recorded. Our restaurant tech specialists will contact <b>${restaurantName}</b> within 2 hours to provide your free offline trial APK and hardware walkthrough.
            </p>
            <button type="button" class="btn btn-primary btn-sm" style="margin-top: 20px;" onclick="document.getElementById('demo-modal').classList.remove('active')">Close</button>
          </div>
        `;
      }, 400);
    });
  }
}
