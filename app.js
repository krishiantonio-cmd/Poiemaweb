// Poiema Spa — client logic
// Reads runtime config from window.POIEMA_CONFIG (injected by index.astro).

(function () {
  // ====== CONFIGURATION ======
  const CALENDLY_URL = window.POIEMA_CONFIG?.calendlyUrl || '';
  const WHATSAPP_NUMBER = window.POIEMA_CONFIG?.whatsappNumber || '';

  // Discount codes. Add/remove/edit here.
  // - percent: % off the price
  // - validFrom / validTo: optional ISO dates (inclusive). Omit for no limit.
  const CODES = {
    LOVE10: { percent: 10 },
    ANNIVERSARY: { percent: 20, validFrom: '2026-07-01', validTo: '2026-07-31' },
    BIRTHDAY: { percent: 15, validTo: '2026-06-30' },
  };
  const USED_CODES_KEY = 'poiema_used_codes';

  // ====== STATE ======
  let currentSelection = null;
  let appliedCode = null;

  // ====== HELPERS ======
  function formatMoney(n) {
    return Number.isInteger(n) ? n.toString() : n.toFixed(2);
  }

  function getUsedCodes() {
    try {
      return JSON.parse(localStorage.getItem(USED_CODES_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function markCodeUsed(code) {
    const used = getUsedCodes();
    if (!used.includes(code)) {
      used.push(code);
      localStorage.setItem(USED_CODES_KEY, JSON.stringify(used));
    }
  }

  // ====== CORE FUNCTIONS ======
  function selectItem(item) {
    currentSelection = item;
    appliedCode = null;

    document.getElementById('sumName').innerHTML =
      item.type === 'package' ? '<em>' + item.name + '</em>' : item.name;
    document.getElementById('sumDuration').textContent = item.duration;

    const inc = document.getElementById('sumIncludes');
    inc.innerHTML = '';
    item.includes.forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      inc.appendChild(li);
    });

    document.getElementById('discountInput').value = '';
    document.getElementById('discountError').textContent = '';
    document.getElementById('discountInputWrap').classList.remove('hidden');
    document.getElementById('discountAppliedWrap').classList.add('hidden');
    document.getElementById('subtotalRow').classList.add('hidden');
    document.getElementById('discountRow').classList.add('hidden');

    updateTotals();
    switchView('payView');
  }

  function updateTotals() {
    if (!currentSelection) return;
    const base = parseFloat(currentSelection.price);
    let final = base;

    if (appliedCode) {
      document.getElementById('subtotalRow').classList.remove('hidden');
      document.getElementById('discountRow').classList.remove('hidden');
      document.getElementById('subtotalAmount').textContent = base;
      document.getElementById('discountCodeLabel').textContent =
        appliedCode.code + ' (\u2212' + appliedCode.percent + '%)';
      final = Math.round((base - (base * appliedCode.percent) / 100) * 100) / 100;
      const discount = Math.round((base - final) * 100) / 100;
      document.getElementById('discountAmount').textContent = formatMoney(discount);
    } else {
      document.getElementById('subtotalRow').classList.add('hidden');
      document.getElementById('discountRow').classList.add('hidden');
    }

    document.getElementById('sumPrice').textContent = formatMoney(final);
    document.getElementById('qrAmount').textContent = formatMoney(final);
  }

  function applyCode() {
    const input = document.getElementById('discountInput');
    const errorEl = document.getElementById('discountError');
    const code = input.value.trim().toUpperCase();

    const showError = (msg) => {
      errorEl.textContent = msg;
      errorEl.classList.remove('shake');
      void errorEl.offsetWidth;
      errorEl.classList.add('shake');
    };

    if (!code) { showError('Please enter a code.'); return; }
    const def = CODES[code];
    if (!def) { showError("That code doesn't exist."); return; }

    const today = new Date();
    const todayStr =
      today.getFullYear() + '-' +
      String(today.getMonth() + 1).padStart(2, '0') + '-' +
      String(today.getDate()).padStart(2, '0');
    if (def.validFrom && todayStr < def.validFrom) {
      showError('This code is not valid yet.'); return;
    }
    if (def.validTo && todayStr > def.validTo) {
      showError('This code has expired.'); return;
    }

    if (getUsedCodes().includes(code)) {
      showError('This code has already been used.'); return;
    }

    appliedCode = { code: code, percent: def.percent };
    errorEl.textContent = '';
    document.getElementById('discountInputWrap').classList.add('hidden');
    document.getElementById('discountAppliedWrap').classList.remove('hidden');
    document.getElementById('discountAppliedText').textContent =
      code + ' applied \u00B7 ' + def.percent + '% off';
    updateTotals();
  }

  function removeCode() {
    appliedCode = null;
    document.getElementById('discountInput').value = '';
    document.getElementById('discountError').textContent = '';
    document.getElementById('discountInputWrap').classList.remove('hidden');
    document.getElementById('discountAppliedWrap').classList.add('hidden');
    updateTotals();
  }

  function confirmPaid() {
    if (!currentSelection) return;

    if (appliedCode) markCodeUsed(appliedCode.code);

    document.getElementById('confName').textContent = currentSelection.name;
    document.getElementById('calendlyLink').href = CALENDLY_URL;

    const finalPrice = document.getElementById('sumPrice').textContent;
    let msg =
      'Hi my love \uD83D\uDC86\u200D\u2640\uFE0F I just paid for ' + currentSelection.name +
      ' (\u20AC' + finalPrice + ') at Poiema Spa.';
    if (appliedCode) {
      msg += ' (Used code ' + appliedCode.code + ' \u2014 ' + appliedCode.percent + '% off \u2728)';
    }
    msg += " I'm booking a time on your calendar now. Can't wait \u2728";

    document.getElementById('whatsappLink').href =
      'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);

    switchView('confView');
  }

  function goBack() {
    switchView('menuView');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchView(id) {
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.add('hidden');
      v.classList.remove('active');
    });
    const next = document.getElementById(id);
    next.classList.remove('hidden');
    void next.offsetWidth;
    next.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ====== INIT ======
  function init() {
    document.querySelectorAll('[data-type]').forEach((el) => {
      el.addEventListener('click', () => {
        const d = el.dataset;
        selectItem({
          type: d.type,
          name: d.name,
          duration: d.duration,
          price: d.price,
          includes: d.includes.split('|'),
        });
      });
    });

    const di = document.getElementById('discountInput');
    if (di) {
      di.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); applyCode(); }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose functions used by inline onclick handlers
  window.applyCode = applyCode;
  window.removeCode = removeCode;
  window.confirmPaid = confirmPaid;
  window.goBack = goBack;
})();
