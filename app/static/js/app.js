// Waitlist countdowns are independent; an expired hold must not disable another hold.
document.querySelectorAll('.countdown').forEach(function (el) {
  const seconds = Math.max(0, Number(el.dataset.seconds) || 0);
  const deadline = Date.now() + seconds * 1000;
  function tick() {
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!left) {
      el.textContent = 'expired';
      document.querySelectorAll('button.claim').forEach(function (b) {
        if (b.dataset.hold === el.dataset.hold) b.disabled = true;
      });
      return;
    }
    el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    setTimeout(tick, 1000);
  }
  tick();
});
const add = document.getElementById('add-cat');
if (add) add.addEventListener('click', function () {
  const tpl = document.getElementById('cat-row').content.cloneNode(true);
  const first = tpl.querySelector('input[name="cat_name"]');
  document.getElementById('cat-rows').appendChild(tpl);
  if (first) first.focus();
});
document.querySelectorAll('[data-password]').forEach(function (button) {
  button.addEventListener('click', function () {
    const input = document.getElementById(button.dataset.password);
    if (!input) return;
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    button.textContent = reveal ? 'Hide password' : 'Show password';
    button.setAttribute('aria-pressed', String(reveal));
  });
});
document.querySelectorAll('[data-print]').forEach(function (button) {
  button.addEventListener('click', function () { window.print(); });
});
document.querySelectorAll('[data-cover-image]').forEach(function (image) {
  function fallback() { image.hidden = true; }
  image.addEventListener('error', fallback);
  if (image.complete && !image.naturalWidth) fallback();
});

// Discovery controls are progressive enhancements; server filtering still works without JS.
const filterDetails = document.querySelector('[data-responsive-filter]');
if (filterDetails) {
  const desktop = window.matchMedia('(min-width: 992px)');
  function adjustFilters() { filterDetails.open = desktop.matches || filterDetails.hasAttribute('data-filter-active'); }
  adjustFilters();
  desktop.addEventListener('change', adjustFilters);
}
const eventSort = document.querySelector('[data-event-sort]');
const eventGrid = document.querySelector('[data-event-grid]');
if (eventSort && eventGrid) {
  const items = Array.from(eventGrid.querySelectorAll('[data-event-item]'));
  eventSort.addEventListener('change', function () {
    const price = item => item.dataset.price === '' ? Infinity : Number(item.dataset.price);
    const byDate = (a,b) => a.dataset.date.localeCompare(b.dataset.date);
    items.sort((a,b) => eventSort.value === 'price' ? (price(a)-price(b) || byDate(a,b)) : eventSort.value === 'title' ? a.dataset.title.localeCompare(b.dataset.title) : byDate(a,b));
    items.forEach(item => eventGrid.appendChild(item));
  });
}
// Each ticket category gets its own quantity and estimated total.
document.querySelectorAll('[data-unit-price]').forEach(function (form) {
  const qty = form.querySelector('[name="quantity"]');
  const total = form.querySelector('[data-total]');
  const minus = form.querySelector('[data-step="-1"]');
  const plus = form.querySelector('[data-step="1"]');
  const money = new Intl.NumberFormat('en-LK', {minimumFractionDigits:2,maximumFractionDigits:2});
  function update() {
    const value = qty.valueAsNumber;
    const valid = qty.validity.valid && Number.isFinite(value);
    total.textContent = valid ? 'Rs ' + money.format(value * Number(form.dataset.unitPrice)) : 'Enter a valid quantity';
    minus.disabled = !valid || value <= Number(qty.min);
    plus.disabled = !valid || value >= Number(qty.max);
  }
  minus.addEventListener('click', () => { qty.stepDown(); update(); });
  plus.addEventListener('click', () => { qty.stepUp(); update(); });
  qty.addEventListener('input', update);
  update();
});
