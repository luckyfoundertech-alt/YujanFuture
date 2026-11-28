const PRODUCTS = [
{"model":"SS-C6","category":"Pickleball","description":"Intelligent pickleball trainer","capacity":"100 balls","voltage":"DC 12V–12AH","power":"120W","weight":"17.3 kg","frequency":"1.8–9 s/ball","features":"Narrow/middle/wide two-line drills, cross-line programming, self-programming placement, dink/net/NVZ, lob, spin and full-court random play.","page":2,"image":"assets/ss-c6.png"},
{"model":"SS-C2401A","category":"Pickleball","description":"Portable pickleball machine","capacity":"100 balls","voltage":"DC 12V–18AH","power":"120W","weight":"19.5 kg","frequency":"1.8–9 s/ball","features":"Two-line and cross-line drills, self-programming placement, dink/net/NVZ, lob, spin and random court play.","page":3,"image":"assets/ss-c2401a.png"},
{"model":"SS-CX1","category":"Pickleball","description":"Indoor court edition","capacity":"60 balls","voltage":"AC 100–240V","power":"50W","weight":"11.4 kg","frequency":"1.8–9 s/ball","features":"Wireless remote and Bluetooth app control; dink, net attack, NVZ, target practice, drive, volley, lob, spin and angle control.","page":4,"image":"assets/ss-cx1.png"},
{"model":"SS-BX1","category":"Padel","description":"Indoor padel trainer","capacity":"100 balls","voltage":"AC 100–240V","power":"50W","weight":"11.4 kg","frequency":"1.8–9 s/ball","features":"Fixed-position drives and volleys, lob and spin shots, short/deep shots, horizontal and full-court random drills.","page":5,"image":"assets/ss-bx1.png"},
{"model":"SS-T3","category":"Tennis","description":"Tennis ball machine","capacity":"120 balls","voltage":"AC 100–240V","power":"170W","weight":"16 kg","frequency":"1.8–9 s/ball","features":"Two-line drills, lob and vertical drills, 21-point programmable drills, spin, deep/light, fixed and random shots.","page":6,"image":"assets/ss-t3.png"},
{"model":"SS-T5","category":"Tennis","description":"Battery-powered tennis trainer","capacity":"120 balls","voltage":"DC 12V","power":"170W","weight":"17 kg","frequency":"1.8–9 s/ball","features":"21-point programming, adjustable two-line and fixed-point frequency, lob, spin, deep/shallow, random, flat and volley drills.","page":7,"image":"assets/ss-t5.png"},
{"model":"SS-T7 Pro","category":"Tennis","description":"Intelligent tennis trainer","capacity":"140 balls","voltage":"DC 12V–12AH","power":"170W","weight":"17.6 kg","frequency":"1.8–9 s/ball","features":"Self-programming, independent landing positions, wide/middle/narrow two-line drills, lob, spin and full-court random play.","page":8,"image":"assets/ss-t7-pro.png"},
{"model":"SS-T9","category":"Tennis","description":"Advanced tennis ball machine","capacity":"150 balls","voltage":"DC 12V–12AH","power":"180W","weight":"24 kg","frequency":"0.7–9 s/ball","features":"AI follow-up training and return running, independent landing-point programming, spin, lob, deep/light and random drills.","page":9,"image":"assets/ss-t9.png"},
{"model":"SS-T2202A","category":"Tennis","description":"High-output tennis machine","capacity":"150 balls","voltage":"AC 100–240V / DC 12V","power":"360W","weight":"25.5 kg","frequency":"1.8–9 s/ball","features":"21-point programmable drills, adjustable speed/angle/frequency/spin, fixed, random, two-line, lob, flat and volley drills.","page":10,"image":"assets/ss-t2202a.png"},
{"model":"SS-T2300A","category":"Tennis","description":"Programmable tennis trainer","capacity":"150 balls","voltage":"AC 100–240V / DC 12V","power":"360W","weight":"26 kg","frequency":"1.8–9 s/ball","features":"21-point programmable drills, three-line drills, spin, deep/light, fixed, random, flat and volley drills.","page":11,"image":"assets/ss-t2300a.png"},
{"model":"SS-T2403A","category":"Tennis","description":"Indoor tennis training machine","capacity":"120 balls","voltage":"AC 100–240V","power":"80W","weight":"15.3 kg","frequency":"1.8–9 s/ball","features":"35 programmable landing points, 10 programming serves, low-power operation and app-customizable training modes.","page":12,"image":"assets/ss-t2403a.png"},
{"model":"SS-S4015A","category":"Tennis","description":"35-point programmable trainer","capacity":"150 balls","voltage":"AC 100–240V / DC 12V","power":"360W","weight":"28.5 kg","frequency":"1.8–9 s/ball","features":"35-point intelligent landing programming, adjustable serving speed/angle/frequency/spin, fixed, random, two-line and three-line drills.","page":13,"image":"assets/ss-s4015a.png"},
{"model":"SS-TB6","category":"Padel","description":"Intelligent padel ball machine","capacity":"150 balls","voltage":"DC 12V–12AH","power":"170W","weight":"17.5 kg","frequency":"1.8–9 s/ball","features":"Voice, remote, app and WeChat control; custom cross-line placement, lob, spin, flat, volley and full-court drills.","page":14,"image":"assets/ss-tb6.png"},
{"model":"SS-TP210","category":"Padel","description":"Programmable padel trainer","capacity":"170 balls","voltage":"AC 100–240V / DC 12V","power":"360W","weight":"29 kg","frequency":"1.8–9 s/ball","features":"35 optional landing points, fixed/random, flat/volley, two-line, lob, vertical, spin, three-line and cross-line drills.","page":15,"image":"assets/ss-tp210.png"},
{"model":"SS-K2","category":"Basketball","description":"Basketball rebound & serving system","capacity":"—","voltage":"AC 100–240V","power":"170W","weight":"107 kg","frequency":"—","features":"Fixed-point and horizontal random drills, adjustable elevation, optional app and remote control, folding net and moving wheels.","page":16,"image":"assets/ss-k2.png"},
{"model":"SS-K3","category":"Basketball","description":"Basketball training system","capacity":"—","voltage":"AC 100–240V","power":"170W","weight":"107 kg","frequency":"—","features":"Fixed-point, horizontal random and selectable drill patterns with adjustable elevation angle.","page":17,"image":"assets/ss-k3.png"},
{"model":"SS-K2100A","category":"Basketball","description":"Smart basketball training machine","capacity":"1–3 balls","voltage":"AC 100–240V","power":"360W","weight":"126 kg","frequency":"1.5–7 s/ball","features":"Fixed-point, spin and random drills; 2/3/5/7-point drills; adjustable speed and frequency; timing, scoring and hit-rate display.","page":18,"image":"assets/ss-k2100a.png"},
{"model":"SS-K2101","category":"Basketball","description":"Basketball serving system","capacity":"1–3 balls","voltage":"AC 100–240V","power":"360W","weight":"118 kg","frequency":"1.5–7 s/ball","features":"Fixed-point and horizontal drills, adjustable speed/frequency/elevation, intelligent serving and moving wheels.","page":19,"image":"assets/ss-k2101.png"},
{"model":"SS-K2101A","category":"Basketball","description":"Smart basketball training system","capacity":"1–3 balls","voltage":"AC 100–240V","power":"360W","weight":"118 kg","frequency":"1.5–7 s/ball","features":"Fixed-point, spin and random drills; two/three/five/seven-point drills; adjustable speed, frequency and left/right angles.","page":20,"image":"assets/ss-k2101a.png"},
{"model":"SS-B5","category":"Badminton","description":"200-shuttle badminton machine","capacity":"200 shuttles","voltage":"DC 12V / AC optional","power":"230W","weight":"26 kg","frequency":"0.75–7.0 s/shuttle","features":"Four cross-line patterns, 21-point programming, two-line and square drills, high clear, smash, net and flat drills.","page":21,"image":"assets/ss-b5.png"},
{"model":"SS-B7 Pro","category":"Badminton","description":"Advanced badminton trainer","capacity":"200 shuttles","voltage":"DC 12V / AC optional","power":"230W","weight":"26 kg","frequency":"0.75–7.0 s/shuttle","features":"Six cross-line patterns, 21-point programming, two/three-line and square drills, high clear, smash, net and flat drills.","page":22,"image":"assets/ss-b7-pro.png"},
{"model":"SS-B9","category":"Badminton","description":"AI badminton robot","capacity":"200 shuttles","voltage":"DC 12V / AC optional","power":"230W","weight":"27.5 kg","frequency":"0.6–7.0 s/shuttle","features":"AI-powered motion training and running return, voice/remote/app/mini-program control, six cross-line patterns and programmable drills.","page":23,"image":"assets/ss-b9.png"},
{"model":"SS-F2101","category":"Football","description":"Intelligent football trainer","capacity":"15 balls","voltage":"AC 100–240V","power":"360W","weight":"102 kg","frequency":"4.5–8 s/ball","features":"35-point programming, ground-ball and header drills, spin, fixed/random, two/three-line, cycle cross-line and angle adjustment.","page":24,"image":"assets/ss-f2101.png"},
{"model":"SS-F2101A","category":"Football","description":"App-controlled football trainer","capacity":"15 balls","voltage":"AC 100–240V","power":"360W","weight":"102 kg","frequency":"4.5–8 s/ball","features":"Smartphone app and remote control, 35-point programming, ground-ball/header/spin/cross-line drills and angle fine-tuning.","page":25,"image":"assets/ss-f2101a.png"},
{"model":"SS-V2201A","category":"Volleyball","description":"Intelligent volleyball trainer","capacity":"30 balls","voltage":"AC 100–240V","power":"360W","weight":"170 kg","frequency":"4.6–8 s/ball","features":"App-controlled drills, vertical 2/3/5-point, two/three-line, 35-point programmable, spin, horizontal, fixed/random and smash drills.","page":26,"image":"assets/ss-v2201a.png"},
{"model":"SS-S5","category":"Stringing","description":"Badminton stringing machine","capacity":"—","voltage":"AC 100–240V","power":"50W","weight":"53.5 kg","frequency":"—","features":"Quad-finger clamps, 6.2-inch HD tactile LCD, opto-electronic knot tension boost, constant-force stringing and synchronized mounting.","page":27,"image":"assets/ss-s5.png"},
{"model":"SS-S6","category":"Stringing","description":"Tennis & badminton stringing machine","capacity":"—","voltage":"AC 100–240V","power":"50W","weight":"55 kg","frequency":"—","features":"Adjustable speed and tension, sound control, self-check, storage, pre-stretch, constant pull, knot function and automatic locking.","page":28,"image":"assets/ss-s6.png"},
{"model":"SS-S7","category":"Stringing","description":"Precision badminton stringing machine","capacity":"—","voltage":"AC 100–240V","power":"50W","weight":"54.1 kg","frequency":"—","features":"6.2-inch tactile LCD, constant pull (±0.1 lb precision), intelligent-lock auto-positioning, pre-stretch and emergency brake.","page":29,"image":"assets/ss-s7.png"},
{"model":"SS-S2169","category":"Stringing","description":"Compact badminton stringing machine","capacity":"—","voltage":"AC 100–240V","power":"35W","weight":"39 kg","frequency":"—","features":"Adjustable speed, kg/lb and sound; self-check, storage memory, pre-stretch, constant pull and knot functions.","page":30,"image":"assets/ss-s2169.png"},
{"model":"SS-S3169","category":"Stringing","description":"Tennis & badminton stringing machine","capacity":"—","voltage":"AC 100–240V","power":"35W","weight":"39 kg","frequency":"—","features":"Adjustable speed, kg/lb and sound; self-check, storage memory, pre-stretch, constant pull and knot functions.","page":31,"image":"assets/ss-s3169.png"},
{"model":"Racquet-H6","category":"Stringing","description":"Prefect badminton stringing workstation","capacity":"—","voltage":"AC 100–240V","power":"50W","weight":"70 kg","frequency":"—","features":"Quad-finger clamps, LCD control, intelligent-lock positioning, height-adjustable workstation and optional voice/charging upgrades.","page":32,"image":"assets/racquet-h6.png"},
{"model":"Racquet-H7","category":"Stringing","description":"Prefect dual-racket stringing workstation","capacity":"—","voltage":"AC 100–240V","power":"150W","weight":"70 kg","frequency":"—","features":"AI voice control, smart height adjustment, fast racket clamping, rod tension system, capacitive touch buttons and 365-day replacement stated in catalogue.","page":33,"image":"assets/racquet-h7.png"}
];

const grid = document.getElementById('productGrid');
const filters = document.getElementById('filters');
const search = document.getElementById('productSearch');
const resultCount = document.getElementById('resultCount');
const noResults = document.getElementById('noResults');
let activeFilter = 'All';

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function renderProducts() {
  const q = search.value.trim().toLowerCase();
  const items = PRODUCTS.filter(p =>
    (activeFilter === 'All' || p.category === activeFilter) &&
    (!q || [p.model, p.category, p.description, p.features].join(' ').toLowerCase().includes(q))
  );

  grid.innerHTML = items.map(p => `
    <article class="product-card" tabindex="0" role="button"
      aria-label="View ${esc(p.model)} details" data-model="${esc(p.model)}">
      <div class="product-image">
        <span class="product-category">${esc(p.category)}</span>
        <img loading="lazy" src="${esc(p.image)}"
          alt="${esc(p.model)} ${esc(p.description)}"
          onerror="this.style.opacity='.12'">
        <span class="product-arrow">↗</span>
      </div>
      <div class="product-info">
        <span class="product-model">${esc(p.model)}</span>
        <h3>${esc(p.description)}</h3>
        <p>${esc(p.features.slice(0, 92))}${p.features.length > 92 ? '…' : ''}</p>
        <div class="product-foot"><span>CAPACITY</span><b>${esc(p.capacity)}</b></div>
      </div>
    </article>
  `).join('');

  resultCount.textContent = `${items.length} PRODUCTS`;
  noResults.hidden = items.length !== 0;

  grid.querySelectorAll('.product-card').forEach(card => {
    const open = () => showProduct(card.dataset.model);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function showProduct(model) {
  const p = PRODUCTS.find(x => x.model === model);
  if (!p) return;

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-product">
      <div class="modal-product-image">
        <img src="${esc(p.image)}" alt="${esc(p.model)}">
      </div>
      <div class="modal-product-copy">
        <span class="product-model">${esc(p.category)} / ${esc(p.model)}</span>
        <h2 id="modalTitle">${esc(p.description)}</h2>
        <p>${esc(p.features)}</p>
        <div class="spec-list">
          ${[
            ['Ball / shuttle capacity', p.capacity],
            ['Voltage', p.voltage],
            ['Max power', p.power],
            ['Net weight', p.weight],
            ['Frequency', p.frequency],
            ['Catalogue page', p.page]
          ].map(([k, v]) => `
            <div class="spec-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>
          `).join('')}
        </div>
        <div class="modal-features">
          Specifications are transcribed from the supplied product manual.
          Please confirm configuration and availability with the manufacturer.
        </div>
        <a class="btn btn-red modal-quote"
          href="https://wa.me/8613182889600?text=${encodeURIComponent(
            'Hello Calla, I am interested in ' + p.model + ' (' + p.description +
            '). Please share details, quotation and availability.'
          )}"
          target="_blank" rel="noopener">
          Enquire about this model <b>↗</b>
        </a>
      </div>
    </div>
  `;

  const modal = document.getElementById('productModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

filters.addEventListener('click', e => {
  const button = e.target.closest('[data-filter]');
  if (!button) return;

  activeFilter = button.dataset.filter;
  filters.querySelectorAll('.filter').forEach(x => {
    x.classList.toggle('active', x === button);
  });
  renderProducts();
});

search.addEventListener('input', renderProducts);

document.querySelectorAll('[data-filter-link]').forEach(a => {
  a.addEventListener('click', () => {
    activeFilter = a.dataset.filterLink;
    filters.querySelectorAll('.filter').forEach(x => {
      x.classList.toggle('active', x.dataset.filter === activeFilter);
    });
    renderProducts();
  });
});

document.querySelectorAll('[data-close]').forEach(x => {
  x.addEventListener('click', closeModal);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navlinks');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = '☰';
  });
});

document.getElementById('inquiryForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);

  const message = `Hello Calla, I would like to enquire about YUJANFUTURE products.
Name / Company: ${f.get('name')}
Email: ${f.get('email')}
Phone / WhatsApp: ${f.get('phone') || 'Not provided'}
Product family: ${f.get('product')}
Message: ${f.get('message') || 'Please share catalogue, pricing and availability.'}`;

  document.getElementById('formFeedback').textContent =
    'Opening WhatsApp with your enquiry…';

  window.open(
    'https://wa.me/8613182889600?text=' + encodeURIComponent(message),
    '_blank',
    'noopener'
  );
});

document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));