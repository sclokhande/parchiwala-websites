/**
 * Parchiwala - WM (Warehouse & Manufacturing Management System)
 * Interactive Simulators, Protocol Inspector, Scan-to-Pack, ROI Calculator
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSimulator();
  initScanFulfillment();
  initRoiCalculator();
  initFaqAccordion();
  initDemoModal();
});

/* ==========================================================================
   1. Audio Synthesizer (Web Audio API - No external files needed)
   ========================================================================== */
const playAudioFeedback = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'beep') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1800, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'print') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    }
  } catch (e) {
    // AudioContext blocked or unsupported, silently fail
  }
};

/* ==========================================================================
   2. Navigation & Header Scroll
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (toggle && menu) {
    const closeMenu = () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.querySelectorAll('.nav-item.dropdown-open').forEach(item => {
        item.classList.remove('dropdown-open');
        item.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      });
    };

    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when clicking any nav link or dropdown item
    document.querySelectorAll('.nav-link, .dropdown-item, .trigger-demo-modal').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });
  }

  // Handle mobile dropdown click toggles
  document.querySelectorAll('.nav-dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const parentItem = trigger.closest('.nav-item');
        if (parentItem) {
          const isOpen = parentItem.classList.toggle('dropdown-open');
          trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
      }
    });
  });
}

/* ==========================================================================
   3. Interactive Simulator (Shipping Label / Legal Metrology / GST Bill / Protocol)
   ========================================================================== */
function initSimulator() {
  const tabs = document.querySelectorAll('.sim-tab-btn');
  const controlPanel = document.getElementById('sim-controls');
  const previewPaper = document.getElementById('thermal-paper');
  const ejectBtn = document.getElementById('sim-eject-btn');

  let currentMode = 'shipping'; // shipping, legal, bill

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentMode = tab.dataset.mode;
      renderControlPanel(currentMode);
      renderThermalSlip(currentMode);
    });
  });

  if (ejectBtn) {
    ejectBtn.addEventListener('click', () => {
      playAudioFeedback('print');
      const viewport = document.querySelector('.thermal-slip-viewport');
      if (viewport) {
        viewport.classList.remove('printing-active');
        void viewport.offsetWidth; // trigger reflow
        viewport.classList.add('printing-active');
      }
    });
  }

  // Initial render
  renderControlPanel('shipping');
  renderThermalSlip('shipping');
}

function renderControlPanel(mode) {
  const panel = document.getElementById('sim-controls');
  if (!panel) return;

  if (mode === 'shipping') {
    panel.innerHTML = `
      <h3 style="margin-bottom: 1.2rem; font-size: 1.3rem;">📦 4x6" Shipping Waybill (TSPL / CPCL)</h3>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>Carrier</label>
          <select id="f-carrier" class="sim-select">
            <option value="Delhivery Express">Delhivery Express</option>
            <option value="Blue Dart Air">Blue Dart Air</option>
            <option value="Xpressbees B2C">Xpressbees</option>
            <option value="Shadowfax">Shadowfax</option>
            <option value="DTDC Express">DTDC Express</option>
          </select>
        </div>
        <div class="sim-form-group">
          <label>Payment Mode</label>
          <select id="f-payment" class="sim-select">
            <option value="COD: ₹1,850.00">COD (₹1,850)</option>
            <option value="PREPAID (ONLINE)">PREPAID</option>
          </select>
        </div>
      </div>
      <div class="sim-form-group">
        <label>Tracking AWB #</label>
        <input type="text" id="f-awb" class="sim-input" value="DEL-8892019482">
      </div>
      <div class="sim-form-group">
        <label>Customer Name</label>
        <input type="text" id="f-cust" class="sim-input" value="Rohit Sharma">
      </div>
      <div class="sim-form-group">
        <label>Destination City & PIN</label>
        <input type="text" id="f-dest" class="sim-input" value="Pune, Maharashtra - 411057">
      </div>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>Weight</label>
          <input type="text" id="f-weight" class="sim-input" value="0.85 Kg">
        </div>
        <div class="sim-form-group">
          <label>Order ID</label>
          <input type="text" id="f-orderid" class="sim-input" value="PW-ORD-9021">
        </div>
      </div>
    `;
    attachInputListeners('shipping');
  } else if (mode === 'legal') {
    panel.innerHTML = `
      <h3 style="margin-bottom: 1.2rem; font-size: 1.3rem;">🏷️ 3x2" Legal Metrology Box Sticker</h3>
      <div class="sim-form-group">
        <label>Product Title</label>
        <input type="text" id="f-prod" class="sim-input" value="ParchiWala Smart Billing & Print Hub">
      </div>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>Model Number</label>
          <input type="text" id="f-model" class="sim-input" value="PW-SARPW22600">
        </div>
        <div class="sim-form-group">
          <label>Serial Number</label>
          <input type="text" id="f-serial" class="sim-input" value="PW-S5M26060128">
        </div>
      </div>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>MRP (Incl. of all taxes)</label>
          <input type="text" id="f-mrp" class="sim-input" value="₹6,500.00">
        </div>
        <div class="sim-form-group">
          <label>Net Quantity</label>
          <input type="text" id="f-netqty" class="sim-input" value="1 Unit">
        </div>
      </div>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>Country of Origin</label>
          <input type="text" id="f-origin" class="sim-input" value="MADE IN INDIA">
        </div>
        <div class="sim-form-group">
          <label>Month & Year Pkd</label>
          <input type="text" id="f-pkddate" class="sim-input" value="09/2026">
        </div>
      </div>
      <div class="sim-form-group">
        <label>Customer Care Phone & Email</label>
        <input type="text" id="f-care" class="sim-input" value="+91 85510 10291 | support@parchiwala.com">
      </div>
    `;
    attachInputListeners('legal');
  } else if (mode === 'bill') {
    panel.innerHTML = `
      <h3 style="margin-bottom: 1.2rem; font-size: 1.3rem;">🧾 80mm GST Tax Invoice (ESC/POS)</h3>
      <div class="sim-form-group">
        <label>Store / Warehouse Name</label>
        <input type="text" id="f-store" class="sim-input" value="PARCHIWALA WAREHOUSE #04">
      </div>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>GSTIN</label>
          <input type="text" id="f-gstin" class="sim-input" value="27AABCU9603R1ZM">
        </div>
        <div class="sim-form-group">
          <label>Invoice No.</label>
          <input type="text" id="f-invno" class="sim-input" value="INV-2026-0891">
        </div>
      </div>
      <div class="sim-form-group">
        <label>Item 1 (Qty x Rate)</label>
        <input type="text" id="f-item1" class="sim-input" value="Smart Print Hub (1 x ₹6,500)">
      </div>
      <div class="sim-form-group">
        <label>Item 2 (Qty x Rate)</label>
        <input type="text" id="f-item2" class="sim-input" value="Thermal Roll 4x6 (2 x ₹499)">
      </div>
      <div class="sim-row">
        <div class="sim-form-group">
          <label>GST Rate</label>
          <input type="text" id="f-gstrate" class="sim-input" value="18% (CGST 9% + SGST 9%)">
        </div>
        <div class="sim-form-group">
          <label>Grand Total</label>
          <input type="text" id="f-invtotal" class="sim-input" value="₹7,498.00">
        </div>
      </div>
    `;
    attachInputListeners('bill');

  }
}

function attachInputListeners(mode) {
  const inputs = document.querySelectorAll('#sim-controls input, #sim-controls select');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      renderThermalSlip(mode);
    });
  });
}


function renderThermalSlip(mode) {
  const paper = document.getElementById('thermal-paper');
  if (!paper) return;

  if (mode === 'shipping') {
    const carrier = document.getElementById('f-carrier')?.value || 'Delhivery Express';
    const payment = document.getElementById('f-payment')?.value || 'COD: ₹1,850.00';
    const awb = document.getElementById('f-awb')?.value || 'DEL-8892019482';
    const cust = document.getElementById('f-cust')?.value || 'Rohit Sharma';
    const dest = document.getElementById('f-dest')?.value || 'Pune, Maharashtra - 411057';
    const weight = document.getElementById('f-weight')?.value || '0.85 Kg';
    const orderid = document.getElementById('f-orderid')?.value || 'PW-ORD-9021';

    paper.innerHTML = `
      <div class="tl-header">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="tl-brand-name" style="font-size: 1.15rem;">${carrier}</span>
          <span style="font-weight: 800; font-size: 0.85rem; background: #000; color: #fff; padding: 2px 6px; border-radius: 3px;">${payment.includes('COD') ? 'COD' : 'PREPAID'}</span>
        </div>
        <div class="tl-sub">Direct Thermal 4x6" Courier Waybill</div>
      </div>
      
      <div class="tl-barcode-wrap">
        <svg viewBox="0 0 260 50" style="width: 90%; height: 50px;">
          <rect x="0" y="0" width="4" height="48" fill="#000"/>
          <rect x="8" y="0" width="2" height="48" fill="#000"/>
          <rect x="14" y="0" width="6" height="48" fill="#000"/>
          <rect x="24" y="0" width="3" height="48" fill="#000"/>
          <rect x="32" y="0" width="5" height="48" fill="#000"/>
          <rect x="42" y="0" width="2" height="48" fill="#000"/>
          <rect x="48" y="0" width="6" height="48" fill="#000"/>
          <rect x="60" y="0" width="4" height="48" fill="#000"/>
          <rect x="68" y="0" width="3" height="48" fill="#000"/>
          <rect x="76" y="0" width="7" height="48" fill="#000"/>
          <rect x="88" y="0" width="2" height="48" fill="#000"/>
          <rect x="94" y="0" width="5" height="48" fill="#000"/>
          <rect x="104" y="0" width="3" height="48" fill="#000"/>
          <rect x="112" y="0" width="6" height="48" fill="#000"/>
          <rect x="122" y="0" width="4" height="48" fill="#000"/>
          <rect x="130" y="0" width="3" height="48" fill="#000"/>
          <rect x="138" y="0" width="6" height="48" fill="#000"/>
          <rect x="148" y="0" width="3" height="48" fill="#000"/>
          <rect x="156" y="0" width="5" height="48" fill="#000"/>
          <rect x="166" y="0" width="2" height="48" fill="#000"/>
          <rect x="174" y="0" width="6" height="48" fill="#000"/>
          <rect x="186" y="0" width="4" height="48" fill="#000"/>
          <rect x="194" y="0" width="3" height="48" fill="#000"/>
          <rect x="202" y="0" width="7" height="48" fill="#000"/>
          <rect x="214" y="0" width="3" height="48" fill="#000"/>
          <rect x="222" y="0" width="5" height="48" fill="#000"/>
          <rect x="232" y="0" width="4" height="48" fill="#000"/>
          <rect x="240" y="0" width="5" height="48" fill="#000"/>
          <rect x="250" y="0" width="3" height="48" fill="#000"/>
        </svg>
        <div class="sim-barcode-text">AWB: ${awb}</div>
      </div>

      <div class="tl-grid">
        <div>
          <span class="tl-field-label">SHIP TO:</span>
          <div class="tl-field-val">${cust}</div>
          <div style="font-size: 0.72rem;">${dest}</div>
        </div>
        <div style="text-align: right;">
          <span class="tl-field-label">AMOUNT TO COLLECT:</span>
          <div class="tl-field-val" style="font-size: 0.95rem; color: #000;">${payment}</div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.6rem;">
        <span><b>Order:</b> ${orderid}</span>
        <span><b>Weight:</b> ${weight}</span>
      </div>

      <div class="tl-legal-notice">
        Routing via Parchiwala-WM Ultra-Fast TSPL Streamer • Instant Handover
      </div>
    `;
  } else if (mode === 'legal') {
    const prod = document.getElementById('f-prod')?.value || 'ParchiWala Smart Billing & Print Hub';
    const model = document.getElementById('f-model')?.value || 'PW-SARPW22600';
    const serial = document.getElementById('f-serial')?.value || 'PW-S5M26060128';
    const mrp = document.getElementById('f-mrp')?.value || '₹6,500.00';
    const netqty = document.getElementById('f-netqty')?.value || '1 Unit';
    const origin = document.getElementById('f-origin')?.value || 'MADE IN INDIA';
    const pkddate = document.getElementById('f-pkddate')?.value || '09/2026';
    const care = document.getElementById('f-care')?.value || '+91 85510 10291 | support@parchiwala.com';

    paper.innerHTML = `
      <div class="tl-header">
        <div class="tl-brand-name">${prod}</div>
        <div class="tl-sub">Statutory Label Under Legal Metrology (Packaged Commodities) Rules</div>
      </div>

      <div class="tl-grid">
        <div><span class="tl-field-label">Model No:</span> <span class="tl-field-val">${model}</span></div>
        <div><span class="tl-field-label">Net Qty:</span> <span class="tl-field-val">${netqty}</span></div>
        <div><span class="tl-field-label">MRP:</span> <span class="tl-field-val" style="font-weight:900;">${mrp}</span></div>
        <div><span class="tl-field-label">Pkd Date:</span> <span class="tl-field-val">${pkddate}</span></div>
      </div>

      <div class="tl-barcode-wrap">
        <svg viewBox="0 0 220 40" style="width: 80%; height: 40px;">
          <rect x="0" y="0" width="3" height="38" fill="#000"/>
          <rect x="6" y="0" width="2" height="38" fill="#000"/>
          <rect x="12" y="0" width="5" height="38" fill="#000"/>
          <rect x="22" y="0" width="2" height="38" fill="#000"/>
          <rect x="30" y="0" width="4" height="38" fill="#000"/>
          <rect x="40" y="0" width="6" height="38" fill="#000"/>
          <rect x="52" y="0" width="2" height="38" fill="#000"/>
          <rect x="60" y="0" width="5" height="38" fill="#000"/>
          <rect x="72" y="0" width="4" height="38" fill="#000"/>
          <rect x="82" y="0" width="3" height="38" fill="#000"/>
          <rect x="92" y="0" width="6" height="38" fill="#000"/>
          <rect x="104" y="0" width="2" height="38" fill="#000"/>
          <rect x="112" y="0" width="5" height="38" fill="#000"/>
          <rect x="124" y="0" width="3" height="38" fill="#000"/>
          <rect x="132" y="0" width="6" height="38" fill="#000"/>
          <rect x="144" y="0" width="3" height="38" fill="#000"/>
          <rect x="152" y="0" width="5" height="38" fill="#000"/>
          <rect x="164" y="0" width="4" height="38" fill="#000"/>
          <rect x="174" y="0" width="5" height="38" fill="#000"/>
          <rect x="184" y="0" width="2" height="38" fill="#000"/>
          <rect x="192" y="0" width="6" height="38" fill="#000"/>
          <rect x="204" y="0" width="4" height="38" fill="#000"/>
        </svg>
        <div class="sim-barcode-text">SN: ${serial}</div>
      </div>

      <div style="font-size: 0.72rem; line-height: 1.4;">
        <div><b>Origin:</b> ${origin}</div>
        <div><b>Consumer Care:</b> ${care}</div>
      </div>

      <div class="tl-legal-notice">
        (MRP inclusive of all taxes) • Made & Packed in India
      </div>
    `;
  } else if (mode === 'bill') {
    const store = document.getElementById('f-store')?.value || 'PARCHIWALA WAREHOUSE #04';
    const gstin = document.getElementById('f-gstin')?.value || '27AABCU9603R1ZM';
    const invno = document.getElementById('f-invno')?.value || 'INV-2026-0891';
    const item1 = document.getElementById('f-item1')?.value || 'Smart Print Hub (1 x ₹6,500)';
    const item2 = document.getElementById('f-item2')?.value || 'Thermal Roll 4x6 (2 x ₹499)';
    const gstrate = document.getElementById('f-gstrate')?.value || '18%';
    const invtotal = document.getElementById('f-invtotal')?.value || '₹7,498.00';

    paper.innerHTML = `
      <div class="tl-header">
        <div class="tl-brand-name">${store}</div>
        <div class="tl-sub">TAX INVOICE / CASH MEMO</div>
        <div style="font-size: 0.72rem; margin-top: 2px;">GSTIN: ${gstin}</div>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.72rem; margin-bottom: 0.5rem;">
        <span><b>Inv:</b> ${invno}</span>
        <span><b>Date:</b> 19/09/2026</span>
      </div>

      <div style="border-top: 1px dashed #000; border-bottom: 1px dashed #000; padding: 0.4rem 0; font-size: 0.75rem; margin-bottom: 0.5rem;">
        <div style="display: flex; justify-content: space-between;">
          <span>${item1}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top: 3px;">
          <span>${item2}</span>
        </div>
      </div>

      <div style="font-size: 0.75rem; line-height: 1.5;">
        <div style="display: flex; justify-content: space-between;">
          <span>GST Rate:</span>
          <span>${gstrate}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 0.95rem; border-top: 1px solid #000; padding-top: 4px; margin-top: 4px;">
          <span>GRAND TOTAL:</span>
          <span>${invtotal}</span>
        </div>
      </div>

      <div class="tl-legal-notice" style="margin-top: 0.8rem;">
        Thank you for choosing Parchiwala-WM!
      </div>
    `;

  }
}

/* ==========================================================================
   4. Scan-to-Verify Warehouse Fulfillment Simulator
   ========================================================================== */
function initScanFulfillment() {
  const scanBtn = document.getElementById('btn-scan-action');
  const progressBar = document.getElementById('scan-progress-bar');
  const progressText = document.getElementById('scan-progress-text');
  const dispatchBtn = document.getElementById('btn-dispatch-order');
  const statusPill = document.getElementById('order-status-pill');

  let verifiedCount = 0;
  const totalItems = 3;

  const itemRows = [
    { btnId: 'scan-item-1', barId: 'bar-item-1', code: 'S5M26060128' },
    { btnId: 'scan-item-2', barId: 'bar-item-2', code: '8901234567894' },
    { btnId: 'scan-item-3', barId: 'bar-item-3', code: '8901234567890' }
  ];

  itemRows.forEach((item, index) => {
    const btn = document.getElementById(item.btnId);
    if (btn) {
      btn.addEventListener('click', () => {
        if (!btn.classList.contains('scanned')) {
          btn.classList.add('scanned');
          btn.textContent = '✓ Verified';
          btn.style.background = 'rgba(16, 185, 129, 0.2)';
          btn.style.color = '#34d399';
          btn.style.borderColor = 'rgba(16, 185, 129, 0.4)';

          playAudioFeedback('beep');
          verifiedCount++;
          updateFulfillmentState();
        }
      });
    }
  });

  if (scanBtn) {
    scanBtn.addEventListener('click', () => {
      const nextPending = itemRows.find(i => {
        const b = document.getElementById(i.btnId);
        return b && !b.classList.contains('scanned');
      });

      if (nextPending) {
        const b = document.getElementById(nextPending.btnId);
        b.click();
      } else {
        alert('All items in order PW-ORD-9021 already scanned & verified!');
      }
    });
  }

  function updateFulfillmentState() {
    const pct = Math.round((verifiedCount / totalItems) * 100);
    if (progressBar) progressBar.style.width = pct + '%';
    if (progressText) progressText.textContent = `${verifiedCount} of ${totalItems} SKUs Verified (${pct}%)`;

    if (verifiedCount === totalItems) {
      playAudioFeedback('success');
      if (statusPill) {
        statusPill.textContent = 'Packed (Ready to Ship)';
        statusPill.style.background = 'rgba(16, 185, 129, 0.2)';
        statusPill.style.color = '#34d399';
      }
      if (dispatchBtn) {
        dispatchBtn.removeAttribute('disabled');
        dispatchBtn.style.opacity = '1';
        dispatchBtn.style.cursor = 'pointer';
        dispatchBtn.classList.add('btn-amber');
      }
    }
  }

  if (dispatchBtn) {
    dispatchBtn.addEventListener('click', () => {
      playAudioFeedback('print');
      alert('Order #PW-ORD-9021 Dispatched! Shipping 4x6 Waybill + 80mm Bill Printed on designated Bluetooth thermal printers.');
      if (statusPill) {
        statusPill.textContent = 'Shipped ✓';
        statusPill.style.background = 'rgba(59, 130, 246, 0.2)';
        statusPill.style.color = '#60a5fa';
      }
      dispatchBtn.setAttribute('disabled', 'true');
      dispatchBtn.style.opacity = '0.5';
    });
  }
}

/* ==========================================================================
   5. Dynamic ROI & Warehouse Savings Calculator
   ========================================================================== */
function initRoiCalculator() {
  const volSlider = document.getElementById('slider-volume');
  const errSlider = document.getElementById('slider-error');
  const saasSlider = document.getElementById('slider-saas');

  const volVal = document.getElementById('val-volume');
  const errVal = document.getElementById('val-error');
  const saasVal = document.getElementById('val-saas');

  const annualTotalEl = document.getElementById('roi-annual-savings');
  const rtoSavingsEl = document.getElementById('roi-rto-savings');
  const laborSavingsEl = document.getElementById('roi-labor-savings');
  const saasSavingsEl = document.getElementById('roi-saas-savings');

  function calculateRoi() {
    const dailyVolume = parseInt(volSlider?.value || '250', 10);
    const errorRate = parseFloat(errSlider?.value || '3.5');
    const monthlySaas = parseInt(saasSlider?.value || '8000', 10);

    if (volVal) volVal.textContent = `${dailyVolume.toLocaleString()} orders/day`;
    if (errVal) errVal.textContent = `${errorRate.toFixed(1)}%`;
    if (saasVal) saasVal.textContent = `₹${monthlySaas.toLocaleString()}/mo`;

    const monthlyOrders = dailyVolume * 30;
    const errorsPreventedPerMonth = monthlyOrders * (errorRate / 100) * 0.90;
    const monthlyRtoSavings = errorsPreventedPerMonth * 220;

    const monthlyLaborHoursSaved = (monthlyOrders * 4.7) / 3600;
    const monthlyLaborSavings = monthlyLaborHoursSaved * 150;

    const monthlySaasSavings = monthlySaas;

    const netMonthlySavings = monthlyRtoSavings + monthlyLaborSavings + monthlySaasSavings;
    const netAnnualSavings = netMonthlySavings * 12;

    if (annualTotalEl) annualTotalEl.textContent = `₹${Math.round(netAnnualSavings).toLocaleString('en-IN')}`;
    if (rtoSavingsEl) rtoSavingsEl.textContent = `₹${Math.round(monthlyRtoSavings * 12).toLocaleString('en-IN')}`;
    if (laborSavingsEl) laborSavingsEl.textContent = `₹${Math.round(monthlyLaborSavings * 12).toLocaleString('en-IN')} (${Math.round(monthlyLaborHoursSaved * 12)} hrs)`;
    if (saasSavingsEl) saasSavingsEl.textContent = `₹${Math.round(monthlySaasSavings * 12).toLocaleString('en-IN')}`;
  }

  [volSlider, errSlider, saasSlider].forEach(slider => {
    if (slider) {
      slider.addEventListener('input', calculateRoi);
    }
  });

  calculateRoi();
}

/* ==========================================================================
   6. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (question && answer) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(other => {
          other.classList.remove('active');
          const otherAns = other.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
        });

        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });
}

/* ==========================================================================
   7. Demo Booking / Trial APK Modal
   ========================================================================== */
function initDemoModal() {
  const modal = document.getElementById('demo-modal');
  const triggers = document.querySelectorAll('.trigger-demo-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const form = document.getElementById('demo-form');
  const submitBtn = document.getElementById('demo-submit-btn');

  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('active');
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Strict submission lock flag to prevent ANY duplicate submissions
  let isSubmitting = false;

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Guard: strictly block duplicate/double clicks
      if (isSubmitting) {
        return false;
      }
      isSubmitting = true;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.6';
        submitBtn.style.cursor = 'not-allowed';
        submitBtn.textContent = '⏳ Submitting Request...';
      }

      const nameVal = document.getElementById('demo-name')?.value.trim() || '';
      const companyVal = document.getElementById('demo-company')?.value.trim() || '';
      const phoneVal = document.getElementById('demo-phone')?.value.trim() || '';
      const ordersVal = document.getElementById('demo-orders')?.value || '50 - 200 orders/day';
      const printerVal = document.getElementById('demo-printer')?.value || 'TSC / Zebra / 4x6 Thermal';

      // Google Form endpoint & form entries
      const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdykJVvLP1ETxvw6uUQFDxxmii0ry3xRORkMLwyawFideIIxA/formResponse';

      const formData = new URLSearchParams();
      formData.append('entry.492128477', nameVal);
      formData.append('entry.2045463229', companyVal);
      formData.append('entry.609153041', phoneVal);
      formData.append('entry.656521268', ordersVal);
      formData.append('entry.1146199808', printerVal);

      try {
        await fetch(googleFormUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: formData.toString()
        });
      } catch (err) {
        console.warn('Google Form submission note:', err);
      }

      playAudioFeedback('success');
      form.innerHTML = `
        <div style="text-align: center; padding: 2rem 1rem;">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
          <h3 style="font-size: 1.5rem; margin-bottom: 0.6rem; color: #ffffff;">Demo Request Received!</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">
            Thank you, <b style="color: #60a5fa;">${nameVal || 'Partner'}</b>! Your details have been submitted directly to our team. We will dispatch your trial APK and schedule a live hardware demonstration on WhatsApp (<b style="color: #34d399;">${phoneVal}</b>) within 30 minutes.
          </p>
          <button class="btn btn-primary" onclick="document.getElementById('demo-modal').classList.remove('active')">Done</button>
        </div>
      `;
    });
  }
}


/* ==========================================================================
   8. Comprehensive Popups & Modals Controller
   ========================================================================== */
function initAllModals() {
  // Generic modal openers: elements with [data-open-modal]
  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-open-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('active');
        playAudioFeedback('beep');
      }
    });
  });

  // Generic modal closers
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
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
  });

  // ESC key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
  });

  // Sub-features inside Modals:
  // 1. Batch Print Simulation
  let batchInterval = null;
  let batchCurrent = 18;
  const batchTotal = 25;
  const batchPauseBtn = document.getElementById('btn-batch-pause');
  const batchProgressFill = document.getElementById('batch-progress-fill');
  const batchCountText = document.getElementById('batch-count-text');
  const batchStatusSub = document.getElementById('batch-status-sub');

  if (batchPauseBtn) {
    batchPauseBtn.addEventListener('click', () => {
      if (batchInterval) {
        clearInterval(batchInterval);
        batchInterval = null;
        batchPauseBtn.textContent = '▶ Resume';
        if (batchStatusSub) batchStatusSub.textContent = 'Batch Paused by Operator';
      } else {
        batchPauseBtn.textContent = '⏸ Pause';
        if (batchStatusSub) batchStatusSub.textContent = 'Streaming Orders to Printer...';
        batchInterval = setInterval(() => {
          if (batchCurrent < batchTotal) {
            batchCurrent++;
            const pct = Math.round((batchCurrent / batchTotal) * 100);
            if (batchProgressFill) batchProgressFill.style.width = pct + '%';
            if (batchCountText) batchCountText.textContent = `${batchCurrent} / ${batchTotal}`;
            playAudioFeedback('beep');
          } else {
            clearInterval(batchInterval);
            batchInterval = null;
            if (batchStatusSub) batchStatusSub.textContent = '✓ Batch of 25 Orders Completed!';
            playAudioFeedback('success');
          }
        }, 1200);
      }
    });
  }

  // 2. Print Preview Paper Size Selector inside Modal
  const previewTabPills = document.querySelectorAll('#modal-print-preview .modal-tab-pill');
  previewTabPills.forEach(pill => {
    pill.addEventListener('click', () => {
      previewTabPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      playAudioFeedback('beep');
    });
  });

  // 3. Printer Role Assignment Toggle
  document.querySelectorAll('.btn-assign-role').forEach(btn => {
    btn.addEventListener('click', () => {
      playAudioFeedback('success');
      alert(`Printer role assigned successfully! Print jobs will now auto-route to this device.`);
    });
  });

  // 4. Column Mapper Confirm Button
  const btnImportConfirm = document.getElementById('btn-import-confirm');
  if (btnImportConfirm) {
    btnImportConfirm.addEventListener('click', () => {
      playAudioFeedback('success');
      alert(`Success! 350 orders imported from Shopify spreadsheet with automatic column mappings applied.`);
      document.getElementById('modal-column-mapper')?.classList.remove('active');
    });
  }
}

// Call in DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initAllModals();
});

/* ==========================================================================
   9. Custom Themed Alert Controller (Replaces native browser alert)
   ========================================================================== */
function showCustomAlert(message, title = 'System Notification', type = 'info') {
  const modal = document.getElementById('custom-alert-modal');
  const iconEl = document.getElementById('ca-icon');
  const titleEl = document.getElementById('ca-title');
  const msgEl = document.getElementById('ca-message');
  const okBtn = document.getElementById('ca-ok-btn');

  if (!modal) {
    // Fallback if modal DOM not loaded yet
    console.log(message);
    return;
  }

  // Smart categorization
  const msgLower = String(message).toLowerCase();
  if (msgLower.includes('printed') || msgLower.includes('dispatched') || msgLower.includes('success') || msgLower.includes('saved') || msgLower.includes('assigned')) {
    type = 'success';
  } else if (msgLower.includes('already scanned') || msgLower.includes('warning') || msgLower.includes('attention') || msgLower.includes('error')) {
    type = 'warning';
  }

  if (iconEl) {
    if (type === 'success') {
      iconEl.className = 'ca-icon-wrap success';
      iconEl.textContent = '✓';
      if (titleEl) titleEl.textContent = title === 'System Notification' ? 'Success ✓' : title;
      playAudioFeedback('success');
    } else if (type === 'warning') {
      iconEl.className = 'ca-icon-wrap warning';
      iconEl.textContent = '⚠️';
      if (titleEl) titleEl.textContent = title === 'System Notification' ? 'Notice' : title;
      playAudioFeedback('beep');
    } else {
      iconEl.className = 'ca-icon-wrap';
      iconEl.textContent = '⚡';
      if (titleEl) titleEl.textContent = title;
      playAudioFeedback('beep');
    }
  }

  if (msgEl) msgEl.textContent = message;
  modal.classList.add('active');

  const closeAlert = () => {
    modal.classList.remove('active');
    if (okBtn) okBtn.removeEventListener('click', closeAlert);
  };

  if (okBtn) {
    okBtn.addEventListener('click', closeAlert);
    setTimeout(() => okBtn.focus(), 100);
  }
}

// Intercept window.alert globally
window.alert = function(msg) {
  showCustomAlert(msg);
};
