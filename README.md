# Parchiwala Web Platform & Product Suite all

Welcome to the official web portal repository for **Parchiwala** — an ultra-fast, offline-first billing, Point-of-Sale (POS), and multi-protocol thermal hardware ecosystem.

---

## 🌟 Products Included

### 1. 🏪 Parchiwala POS (Retail & General Stores)
- **File**: [`index.html`](index.html)
- **Features**:
  - Instant < 3s thermal printing via native ESC/POS streaming.
  - 100% offline local SQLite engine (zero internet dependency).
  - Customer Udhar (credit) ledger & balance tracking.
  - Dual paper roll support: 58mm (32 char) & 80mm (48 char).
  - Automated PDF sales & tax-ready breakdown reports.
  - Interactive live thermal printer simulator with Web Audio synthesis.

### 2. 🍽️ Parchiwala - Cafe / Restaurant / Hotel Management (Parchiwala RM)
- **File**: [`pwrm_index.html`](pwrm_index.html)
- **Features**:
  - Offline table management with live dining room floor plans.
  - Multi-station Kitchen Order Ticket (KOT) routing (Kitchen, Bar, Beverage).
  - Local LAN multi-device sync without cloud latency.
  - Table-to-bill settlement and instant split payments.

### 3. 📦 Parchiwala - Warehouse Management (Parchiwala WM)
- **File**: [`pwwm_index.html`](pwwm_index.html)
- **Features**:
  - High-speed thermal dispatch slip hub and packing station.
  - Multi-protocol thermal label printing (4x6" shipping labels, Legal Metrology, barcodes).
  - Scan-to-verify picking and packing workflows.
  - Bulk Excel order import and offline SKU dispatch queues.

---

## 🚀 Running Locally

To run the full suite locally on a single web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (npx serve)
npx serve .
```

Open in your browser:
- Main Portal & Retail POS: [http://localhost:8000/index.html](http://localhost:8000/index.html)
- Restaurant & Cafe Management: [http://localhost:8000/pwrm_index.html](http://localhost:8000/pwrm_index.html)
- Warehouse Dispatch Hub: [http://localhost:8000/pwwm_index.html](http://localhost:8000/pwwm_index.html)

---

## 📱 Navigation & Features

- **Categorized Navigation**: Desktop dropdown and mobile touch accordion menu for **Our Products** and **POS Tour**.
- **Cross-Product Linking**: Direct seamless new-tab navigation across all three product landing pages.
- **Brand Favicon**: Multi-resolution favicon and Apple touch icon included.

---

## 📄 License & Attribution

&copy; 2026 Parchiwala Systems. All rights reserved. Made in India.