// Utilities and UI logic

// A set of helpful aliases so searching "kolkata" works and more common names map to IANA zones.
const TZ_ALIASES = {
  // South Asia
  "kolkata":"Asia/Kolkata","delhi":"Asia/Kolkata","mumbai":"Asia/Kolkata","chennai":"Asia/Kolkata","bangalore":"Asia/Kolkata","ist":"Asia/Kolkata",
  "sri lanka":"Asia/Colombo","slst":"Asia/Colombo","colombo":"Asia/Colombo",
  "kathmandu":"Asia/Kathmandu","nepal":"Asia/Kathmandu","npt":"Asia/Kathmandu",
  "karachi":"Asia/Karachi","lahore":"Asia/Karachi","islamabad":"Asia/Karachi","pkt":"Asia/Karachi",
  "dhaka":"Asia/Dhaka","bst bangladesh":"Asia/Dhaka","bangladesh":"Asia/Dhaka",
  // Middle East & Gulf
  "dubai":"Asia/Dubai","abu dhabi":"Asia/Dubai","uae":"Asia/Dubai","gst":"Asia/Dubai",
  "muscat":"Asia/Muscat","oman":"Asia/Muscat",
  "riyadh":"Asia/Riyadh","saudi":"Asia/Riyadh","arabia":"Asia/Riyadh","ast arabia":"Asia/Riyadh",
  "doha":"Asia/Qatar","qatar":"Asia/Qatar",
  "kuwait":"Asia/Kuwait","bahrain":"Asia/Bahrain",
  "tehran":"Asia/Tehran","iran":"Asia/Tehran","irst":"Asia/Tehran",
  "baghdad":"Asia/Baghdad","amman":"Asia/Amman","beirut":"Asia/Beirut","jerusalem":"Asia/Jerusalem","tel aviv":"Asia/Jerusalem",
  // East/Southeast Asia
  "beijing":"Asia/Shanghai","shanghai":"Asia/Shanghai","china":"Asia/Shanghai","cst china":"Asia/Shanghai",
  "hong kong":"Asia/Hong_Kong","hkt":"Asia/Hong_Kong",
  "taipei":"Asia/Taipei",
  "tokyo":"Asia/Tokyo","jst":"Asia/Tokyo",
  "seoul":"Asia/Seoul","kst":"Asia/Seoul",
  "singapore":"Asia/Singapore","sgt":"Asia/Singapore",
  "kuala lumpur":"Asia/Kuala_Lumpur","malaysia":"Asia/Kuala_Lumpur","myt":"Asia/Kuala_Lumpur",
  "manila":"Asia/Manila","philippines":"Asia/Manila","pht":"Asia/Manila",
  "bangkok":"Asia/Bangkok","hanoi":"Asia/Bangkok","vientiane":"Asia/Bangkok","ict":"Asia/Bangkok",
  "jakarta":"Asia/Jakarta","wib":"Asia/Jakarta",
  "makassar":"Asia/Makassar","wita":"Asia/Makassar",
  "jayapura":"Asia/Jayapura","wit":"Asia/Jayapura",
  "yangon":"Asia/Yangon","mmt":"Asia/Yangon",
  // Europe
  "london":"Europe/London","uk":"Europe/London","gmt":"UTC","bst":"Europe/London",
  "dublin":"Europe/Dublin","ireland":"Europe/Dublin",
  "lisbon":"Europe/Lisbon","porto":"Europe/Lisbon","wet":"Europe/Lisbon",
  "paris":"Europe/Paris","france":"Europe/Paris","cet":"Europe/Paris",
  "madrid":"Europe/Madrid","barcelona":"Europe/Madrid",
  "berlin":"Europe/Berlin","vienna":"Europe/Vienna","prague":"Europe/Prague","warsaw":"Europe/Warsaw","rome":"Europe/Rome",
  "zurich":"Europe/Zurich","copenhagen":"Europe/Copenhagen","oslo":"Europe/Oslo","stockholm":"Europe/Stockholm","helsinki":"Europe/Helsinki",
  "athens":"Europe/Athens","sofia":"Europe/Sofia","bucharest":"Europe/Bucharest","eet":"Europe/Bucharest",
  "istanbul":"Europe/Istanbul","kyiv":"Europe/Kyiv","moscow":"Europe/Moscow","msk":"Europe/Moscow",
  // Africa
  "casablanca":"Africa/Casablanca","rabat":"Africa/Casablanca",
  "algiers":"Africa/Algiers","tunis":"Africa/Tunis",
  "cairo":"Africa/Cairo",
  "lagos":"Africa/Lagos","wat":"Africa/Lagos",
  "nairobi":"Africa/Nairobi","eat":"Africa/Nairobi",
  "johannesburg":"Africa/Johannesburg","sast":"Africa/Johannesburg",
  "khartoum":"Africa/Khartoum","addis ababa":"Africa/Addis_Ababa","abidjan":"Africa/Abidjan",
  // Americas
  "new york":"America/New_York","nyc":"America/New_York","est":"America/New_York","edt":"America/New_York",
  "chicago":"America/Chicago","cst":"America/Chicago","cdt":"America/Chicago",
  "denver":"America/Denver","mst":"America/Denver","mdt":"America/Denver",
  "los angeles":"America/Los_Angeles","la":"America/Los_Angeles","pst":"America/Los_Angeles","pdt":"America/Los_Angeles",
  "toronto":"America/Toronto","ottawa":"America/Toronto","montreal":"America/Toronto",
  "vancouver":"America/Vancouver","calgary":"America/Edmonton",
  "halifax":"America/Halifax","atlantic":"America/Halifax","ast canada":"America/Halifax",
  "st johns":"America/St_Johns","newfoundland":"America/St_Johns","nst":"America/St_Johns",
  "mexico city":"America/Mexico_City",
  "bogota":"America/Bogota","lima":"America/Lima","quito":"America/Guayaquil",
  "santiago":"America/Santiago","buenos aires":"America/Argentina/Buenos_Aires","sao paulo":"America/Sao_Paulo","caracas":"America/Caracas","la paz":"America/La_Paz",
  "anchorage":"America/Anchorage","alaska":"America/Anchorage","akst":"America/Anchorage",
  "honolulu":"Pacific/Honolulu","hawaii":"Pacific/Honolulu","hst":"Pacific/Honolulu",
  // Oceania
  "perth":"Australia/Perth","awst":"Australia/Perth",
  "darwin":"Australia/Darwin","acst":"Australia/Darwin",
  "adelaide":"Australia/Adelaide",
  "sydney":"Australia/Sydney","melbourne":"Australia/Sydney","brisbane":"Australia/Brisbane","aest":"Australia/Sydney","aedt":"Australia/Sydney",
  "auckland":"Pacific/Auckland","wellington":"Pacific/Auckland","nzst":"Pacific/Auckland","nzdt":"Pacific/Auckland",
  "fiji":"Pacific/Fiji","tonga":"Pacific/Tongatapu","samoa":"Pacific/Apia","tahiti":"Pacific/Tahiti","chatham":"Pacific/Chatham",
  // Generic/Offsets
  "utc":"UTC","gmt+0":"UTC","gmt 0":"UTC"
};

function isValidZone(z){ try{ new Intl.DateTimeFormat('en-US',{timeZone:z}); return true; }catch(e){ return false; } }

function getAllTimeZones() {
  if (typeof Intl.supportedValuesOf === 'function') {
    try {
      const values = Intl.supportedValuesOf('timeZone');
      if (values && values.length) return values;
    } catch (e) {}
  }
  // Extensive fallback (common zones, includes Asia/Kolkata and many others)
  return [
    "UTC","Europe/London","Europe/Paris","Europe/Berlin","Europe/Madrid","Europe/Rome","Europe/Moscow",
    "America/New_York","America/Chicago","America/Denver","America/Los_Angeles","America/Toronto","America/Vancouver",
    "America/Sao_Paulo","America/Argentina/Buenos_Aires","America/Mexico_City",
    "Asia/Kolkata","Asia/Karachi","Asia/Kathmandu","Asia/Dhaka","Asia/Colombo","Asia/Dubai","Asia/Tehran","Asia/Yerevan",
    "Asia/Singapore","Asia/Shanghai","Asia/Tokyo","Asia/Seoul","Asia/Hong_Kong","Asia/Taipei",
    "Australia/Perth","Australia/Darwin","Australia/Adelaide","Australia/Sydney","Pacific/Auckland","Pacific/Chatham"
  ];
}

// Build ticks and numerals
function buildTicks(ul, numeralUl) {
  const dial = ul.closest('.dial');
  const size = dial ? dial.offsetWidth : 200;
  const tickRadius = Math.max(30, (size/2) - 12); // 12px margin from border

  ul.innerHTML = '';
  for (let i=0;i<60;i++) {
    const li = document.createElement('li');
    if (i % 5 === 0) li.classList.add('major');
    li.style.transform = `translateX(-50%) rotate(${i*6}deg)`;
    li.style.transformOrigin = `50% ${tickRadius}px`;
    ul.appendChild(li);
  }
  if (numeralUl){
    numeralUl.innerHTML='';
    // place numerals comfortably inside tick ring
    const numeralRadius = Math.max(40, tickRadius - 24);
    for (let h=1; h<=12; h++){
      const li = document.createElement('li');
      const angle = (h % 12) * 30 * Math.PI/180;
      const x = Math.sin(angle) * numeralRadius;
      const y = -Math.cos(angle) * numeralRadius;
      li.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
      li.textContent = h;
      numeralUl.appendChild(li);
    }
  }
}

// Time parts + abbrev/offset
function getTimeParts(timeZone) {
  const now = new Date();

  // H/M/S parts
  const tparts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(now).reduce((acc, p) => (acc[p.type] = p.value, acc), {});
  const h = parseInt(tparts.hour,10);
  const m = parseInt(tparts.minute,10);
  const s = parseInt(tparts.second,10);

  // Date string
  const dateStr = new Intl.DateTimeFormat('en-US', {
    timeZone, weekday: 'short', year: 'numeric', month: 'short', day: '2-digit'
  }).format(now);

  // Abbreviation using formatToParts (avoid AM/PM confusion)
  let abbr = '';
  try {
    const partsShort = new Intl.DateTimeFormat('en-US', {
      timeZone, timeZoneName: 'short', hour:'2-digit'
    }).formatToParts(now);
    const tzPartShort = partsShort.find(p => p.type === 'timeZoneName');
    if (tzPartShort) abbr = tzPartShort.value;
  } catch(e){}

  // If abbr looks like GMT/UTC offset, try generic name
  if (!abbr || /^GMT|^UTC/i.test(abbr)) {
    try {
      const partsGen = new Intl.DateTimeFormat('en-US', {
        timeZone, timeZoneName: 'shortGeneric', hour:'2-digit'
      }).formatToParts(now);
      const tzPartGen = partsGen.find(p => p.type === 'timeZoneName');
      if (tzPartGen) abbr = tzPartGen.value;
    } catch(e){}
  }

  // Strip "GMT+..." text from abbr; keep only letters (e.g., IST, JST).
  if (abbr && !/^[A-Za-z]{2,6}$/.test(abbr)) abbr = '';

  // Offset label always computed
  let offsetLabel = '';
  try {
    const z = new Intl.DateTimeFormat('en-GB', { timeZone, timeZoneName: 'shortOffset', hour:'2-digit' }).format(now);
    const m2 = z.match(/\(GMT([^)]+)\)/i);
    offsetLabel = m2 ? `UTC${m2[1]}` : '';
  } catch(e){}

  // Fallback: if abbr still empty, show nothing; we'll rely on offset badge
  return { h, m, s, dateStr, abbr, offsetLabel };
}


function to12h(h) {
  const hours12 = ((h + 11) % 12) + 1;
  const ampm = h >= 12 ? 'PM' : 'AM';
  return { hours12, ampm };
}
function pad(n){ return n.toString().padStart(2,'0'); }
function getThemeByHour(hour){
  if (hour >= 5 && hour <= 11) return 'theme-morning';
  if (hour >= 12 && hour <= 17) return 'theme-afternoon';
  return 'theme-night';
}

// Create a clock card DOM element
function createClockCard(tz, big=false){
  const card = document.createElement('div');
  card.className = `clock-card${big ? ' big' : ''}`;
  card.dataset.tz = tz;

  const header = document.createElement('div');
  header.className = 'clock-header';

  const title = document.createElement('a');
  title.className = 'clock-title';
  title.href = `timezone.html?tz=${encodeURIComponent(tz)}`;
  title.textContent = tz;

  const meta = document.createElement('div');
  meta.className = 'meta';
  const offset = document.createElement('span'); offset.className = 'badge offset';
  const abbr = document.createElement('span'); abbr.className = 'badge abbr';
  meta.append(abbr, offset);

  header.append(title, meta);

  
if (!big) {
  const remove = document.createElement('button');
  remove.className = 'remove';
  remove.title = 'Remove this clock';
  remove.textContent = '×';
  remove.addEventListener('click', () => card.remove());
  card.appendChild(remove);
}


  const analogWrap = document.createElement('div');
  analogWrap.className = 'analog';
  const dial = document.createElement('div'); dial.className = 'dial';
  const hourHand = document.createElement('div'); hourHand.className = 'hour hand';
  const minHand = document.createElement('div'); minHand.className = 'minute hand';
  const secHand = document.createElement('div'); secHand.className = 'second hand';
  const cap = document.createElement('div'); cap.className = 'center-cap';
  const ticks = document.createElement('ul'); ticks.className = 'ticks';
  const numerals = document.createElement('ul'); numerals.className = 'numerals';
  buildTicks(ticks, numerals);
  dial.append(hourHand, minHand, secHand, cap, ticks, numerals);
  analogWrap.append(dial);

  const digital = document.createElement('div');
  digital.className = 'digital';
  const timeSpan = document.createElement('span'); timeSpan.className = 'time';
  const ampmSpan = document.createElement('span'); ampmSpan.className = 'ampm';
  digital.append(timeSpan, ampmSpan);

  const date = document.createElement('div'); date.className = 'date';

  card.append(header, analogWrap, digital, date);
  return card;
}

function updateCard(card, opts){
  const tz = card.dataset.tz;
  const { h, m, s, dateStr, abbr, offsetLabel } = getTimeParts(tz);

  card.classList.remove('theme-morning','theme-afternoon','theme-night');
  card.classList.add(getThemeByHour(h));

  const hourDeg = ((h%12) + m/60 + s/3600) * 30;
  const minDeg = (m + s/60) * 6;
  const secDeg = s * 6;
  card.querySelector('.hand.hour').style.transform = `translate(-50%, -100%) rotate(${hourDeg}deg)`;
  card.querySelector('.hand.minute').style.transform = `translate(-50%, -100%) rotate(${minDeg}deg)`;
  card.querySelector('.hand.second').style.transform = `translate(-50%, -100%) rotate(${secDeg}deg)`;

  const use24 = opts.use24h;
  const showSeconds = opts.showSeconds;
  const viewMode = opts.viewMode;

  let hours = h;
  let ampmText = '';
  if (!use24){
    const t12 = to12h(h);
    hours = t12.hours12;
    ampmText = t12.ampm;
  }
  const timeStr = `${pad(hours)}:${pad(m)}${showSeconds? ':'+pad(s) : ''}`;

  card.querySelector('.time').textContent = timeStr;
  card.querySelector('.ampm').textContent = use24 ? '' : ampmText;
  card.querySelector('.date').textContent = dateStr;
  const offsetEl = card.querySelector('.badge.offset');
  if (offsetEl){ offsetEl.textContent = offsetLabel || ''; offsetEl.style.display = offsetLabel ? 'inline-flex' : 'none'; }
  const abbrEl = card.querySelector('.badge.abbr');
  if (abbrEl){ abbrEl.textContent = abbr || ''; abbrEl.style.display = abbr ? 'inline-flex' : 'none'; }

  // View mode toggles
  card.classList.remove('hide-analog','hide-digital');
  if (viewMode === 'analog') card.classList.add('hide-digital');
  if (viewMode === 'digital') card.classList.add('hide-analog');
}

// Populate select inputs with time zones (complete list) + add aliases as optgroup
function populateDatalist(datalistEl){
  const zones = getAllTimeZones();
  datalistEl.innerHTML = '';
  zones.forEach(z => {
    const opt = document.createElement('option'); opt.value = z; datalistEl.appendChild(opt);
  });
  const aliasKeys = Object.keys(TZ_ALIASES).sort();
  aliasKeys.forEach(k => {
    const opt = document.createElement('option');
    opt.value = `${k} → ${TZ_ALIASES[k]}`;
    datalistEl.appendChild(opt);
  });
}

// Normalize a search token (check aliases and offsets)
function resolveSearchToZone(q){
  const zones = getAllTimeZones();
  const ql = q.trim().toLowerCase();

  if (TZ_ALIASES[ql]) return TZ_ALIASES[ql];

  // Direct match of IANA id
  if (zones.includes(q)) return q;

  // Try partial match
  const cand = zones.find(z => z.toLowerCase().includes(ql));
  if (cand) return cand;

  // Accept UTC±HH:MM
  const m = ql.match(/^utc ?([+-]\d{1,2})(?::?(\d{2}))?$/);
  if (m){
    // Find any zone with same offset now
    const targetOffset = `UTC${m[1].padStart(3,'+0')}${m[2]?':'+m[2]:'00'}`;
    for (const z of zones){
      const { offsetLabel } = getTimeParts(z);
      if (offsetLabel === targetOffset) return z;
    }
  }
  return null;
}

// App pages
(function(){
  const isDashboard = document.getElementById('clock-grid') !== null;
  const isDetail = document.getElementById('clock-detail') !== null;
  const isAll = document.getElementById('tz-list') !== null;

  if (isDashboard){
    const tzInput = document.getElementById('tz-input');
    const dl = document.getElementById('tz-datalist');
    populateDatalist(dl);
    tzInput.value = 'Asia/Kolkata';
    const grid = document.getElementById('clock-grid');
    const addBtn = document.getElementById('add-clock');
    const formatToggle = document.getElementById('formatToggle');
    const secondsToggle = document.getElementById('secondsToggle');
    const viewModeSel = document.getElementById('viewMode');

    const opts = { use24h: false, showSeconds: true, viewMode: 'both' };
    viewModeSel.addEventListener('change', ()=> opts.viewMode = viewModeSel.value);
    formatToggle.addEventListener('change', ()=> opts.use24h = formatToggle.checked);
    secondsToggle.addEventListener('change', ()=> opts.showSeconds = secondsToggle.checked);

    ["Asia/Kolkata","Europe/London","America/New_York","Asia/Tokyo","Australia/Sydney"].forEach(tz => {
      grid.appendChild(createClockCard(tz));
    });

    addBtn.addEventListener('click', ()=>{
      const raw = tzInput.value.trim();
      const hint = raw.includes('→') ? raw.split('→').pop().trim() : raw;
      const zones = getAllTimeZones();
      const resolved = resolveSearchToZone(hint);
      const tz = resolved && zones.includes(resolved) ? resolved : (zones.includes(hint) ? hint : null);
      if (!tz) { alert('Please pick a valid time zone (use suggestions).'); return; }
      const exists = Array.from(grid.children).some(c=>c.dataset.tz===tz);
      if (!exists) grid.appendChild(createClockCard(tz));
    });

    function tick(){
      const cards = grid.querySelectorAll('.clock-card');
      cards.forEach(card => updateCard(card, opts));
    }
    tick();
    setInterval(tick, 1000);
  }

  if (isDetail){
    const params = new URLSearchParams(location.search);
    let tz = params.get('tz') || "Asia/Kolkata";
    // Allow user to paste aliases/ids not exact casing
    const resolved = resolveSearchToZone(tz) || tz;
    tz = resolved;

    const tzInput = document.getElementById('tz-input-detail');
    const dl = document.getElementById('tz-datalist-detail');
    populateDatalist(dl);
    tzInput.value = tz;
    const card = document.getElementById('clock-detail');
    const title = document.getElementById('clock-title');
    const abbrBadge = document.getElementById('abbr-label');
    const offsetBadge = document.getElementById('offset-label');
    card.dataset.tz = tz;
    if(!card.querySelector('.abbr-pill')){ const p=document.createElement('span'); p.className='abbr-pill'; card.appendChild(p); }
    // ensure ticks and numerals are rendered on the detail page
    const ticksEl = card.querySelector('.ticks');
    const numsEl  = card.querySelector('.numerals');
    buildTicks(ticksEl, numsEl);
    title.textContent = tz;
    title.href = `timezone.html?tz=${encodeURIComponent(tz)}`;

    const opts = { use24h: false, showSeconds: true, viewMode: 'both' };
    const formatToggle = document.getElementById('formatToggle');
    const secondsToggle = document.getElementById('secondsToggle');
    const viewModeSel = document.getElementById('viewMode');
    formatToggle.checked = false;
    secondsToggle.checked = true;
    viewModeSel.value = 'both';
    formatToggle.addEventListener('change', ()=> opts.use24h = formatToggle.checked);
    secondsToggle.addEventListener('change', ()=> opts.showSeconds = secondsToggle.checked);
    viewModeSel.addEventListener('change', ()=> opts.viewMode = viewModeSel.value);

    tzInput.addEventListener('change', ()=>{
      const raw = tzInput.value.trim();
      const hint = raw.includes('→') ? raw.split('→').pop().trim() : raw;
      const zones = getAllTimeZones();
      const resolved = resolveSearchToZone(hint);
      const newTz = resolved && zones.includes(resolved) ? resolved : (zones.includes(hint) ? hint : null);
      if (!newTz) { alert('Please pick a valid time zone (use suggestions).'); return; }
      card.dataset.tz = newTz;
      title.textContent = newTz;
      history.replaceState({}, '', `timezone.html?tz=${encodeURIComponent(newTz)}`);
    });

    function tick(){
      if (card.querySelector('.ticks').children.length === 0) {
        buildTicks(card.querySelector('.ticks'), card.querySelector('.numerals'));
      }
      updateCard(card, opts);
    }
    tick();
    setInterval(tick, 1000);
  }

  if (isAll){
    const list = document.getElementById('tz-list');
    const zones = getAllTimeZones();
    const search = document.getElementById('search');

    function render(filter=''){
      list.innerHTML = '';
      const q = filter.trim();
      let show = zones.slice();
      if (q){
        const resolved = resolveSearchToZone(q);
        if (resolved && !zones.includes(resolved)) show.unshift(resolved);
        show = show.filter(z => z.toLowerCase().includes(q.toLowerCase()) || (resolved && z===resolved));
      }
      // Also append alias suggestions
      Object.entries(TZ_ALIASES).forEach(([k,v])=>{
        if (!q || k.includes(q.toLowerCase())){
          if (!show.includes(v)) show.push(v);
        }
      });
      // de-duplicate
      show = Array.from(new Set(show));

      show.forEach(z => {
        const item = document.createElement('div');
        item.className = 'tz-item';
        item.addEventListener('click', ()=>{
          location.href = `timezone.html?tz=${encodeURIComponent(z)}`;
        });
        const label = document.createElement('div');
        label.className = 'label';
        label.textContent = z;
        const small = document.createElement('div');
        small.className = 'small';
        const { h, m } = getTimeParts(z);
        small.textContent = `Now: ${pad(h)}:${pad(m)}`;
        item.append(label, small);
        list.appendChild(item);
      });
    }
    render();
    search.addEventListener('input', ()=> render(search.value));
  }
})();


// --- Converter page logic ---
function getOffsetMinutesForInstant(tz, instant){
  // Robustly parse offset like "GMT+05:30" or "UTC-04:00" from timeZoneName part
  try{
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'shortOffset',
      hour: '2-digit'
    }).formatToParts(instant);
    const tzp = parts.find(p => p.type === 'timeZoneName');
    if (tzp && tzp.value){
      const m = tzp.value.match(/(?:GMT|UTC)\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?/i);
      if (m){
        const sign = m[1] === '-' ? -1 : 1;
        const hh = parseInt(m[2], 10);
        const mm = parseInt(m[3] || '0', 10);
        return sign * (hh*60 + mm);
      }
    }
  }catch(e){}
  // Fallback if formatToParts not supported
  try{
    const s = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'shortOffset',
      hour: '2-digit'
    }).format(instant);
    const m = s.match(/(?:GMT|UTC)\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?/i);
    if (m){
      const sign = m[1] === '-' ? -1 : 1;
      const hh = parseInt(m[2], 10);
      const mm = parseInt(m[3] || '0', 10);
      return sign * (hh*60 + mm);
    }
  }catch(e){}
  return 0;
}

function localToInstant(tz, y, m, d, H){
  // initial guess: use UTC same wall time
  let inst = new Date(Date.UTC(y, m-1, d, H, 0, 0));
  for (let i=0;i<3;i++){
    const off = getOffsetMinutesForInstant(tz, inst);
    inst = new Date(Date.UTC(y, m-1, d, H, 0, 0) - off*60000);
  }
  return inst;
}

function dateKeyFor(tz, instant){ return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year:'numeric', month:'2-digit', day:'2-digit' }).format(instant); }

function formatFor(tz, instant, use24){
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: !use24, timeZoneName: 'short', hour:'2-digit', minute:'2-digit' }).formatToParts(instant);
  const map = Object.fromEntries(parts.map(p=>[p.type,p.value]));
  const time = use24 ? `${map.hour}:${map.minute}` : `${map.hour}:${map.minute}`;
  const ampm = use24 ? '' : (map.dayPeriod || '').toUpperCase();
  const tzName = (map.timeZoneName || '').replace(/^GMT.*/,'').trim();
  return { time, ampm, tzName };
}

(function(){
  const isConverter = document.getElementById('convTable') !== null;
  if (!isConverter) return;

  const fromInput = document.getElementById('from-input');
  const toInput = document.getElementById('to-input');
  const dlFrom = document.getElementById('tz-dl-from');
  const dlTo = document.getElementById('tz-dl-to');
  const datePick = document.getElementById('datePick');
  const conv24h = document.getElementById('conv24h');
  const stepSel = document.getElementById('stepSel');
  const swapBtn = document.getElementById('swap');
  const buildBtn = document.getElementById('build');
  const tbody = document.getElementById('convBody');
  const fromLabel = document.getElementById('fromLabel');
  const toLabel = document.getElementById('toLabel');

  populateDatalist(dlFrom); populateDatalist(dlTo);

  function setDefaultDateFor(tz){
    const now = new Date();
    return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year:'numeric', month:'2-digit', day:'2-digit' }).format(now);
  }

  if (!fromInput.value) fromInput.value = 'America/New_York';
  if (!toInput.value) toInput.value = 'Asia/Kolkata';
  conv24h.checked = false;
  datePick.value = setDefaultDateFor('America/New_York');

  function normalize(raw){
    const r = (raw||'').trim();
    const hint = r.includes('→') ? r.split('→').pop().trim() : r;
    return resolveSearchToZone(hint) || hint;
  }

  function labelTime(h, m, use24){
    if (use24) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
    const total = h*60+m;
    let H = Math.floor(total/60)%24; if (H<0) H+=24;
    const mm = (total%60+60)%60;
    const ap = H>=12?'PM':'AM';
    const h12 = ((H+11)%12)+1;
    return `${String(h12).padStart(2,'0')}:${String(mm).padStart(2,'0')} ${ap}`;
  }

  function build(){
    let fromZ = normalize(fromInput.value || 'America/New_York');
    let toZ = normalize(toInput.value || 'Asia/Kolkata');
    if (!isValidZone(fromZ)) { alert('Pick valid "From" time zone from suggestions.'); return; }
    if (!isValidZone(toZ))   { alert('Pick valid "To" time zone from suggestions.'); return; }
    const use24 = conv24h.checked;
    const step = parseInt(stepSel.value,10) || 60;

    const dv = (datePick.value || setDefaultDateFor(fromZ)).split('-');
    const yy = parseInt(dv[0],10), mm = parseInt(dv[1],10), dd = parseInt(dv[2],10);

    tbody.innerHTML='';
    fromLabel.textContent = fromZ;
    toLabel.textContent = toZ;

    // Base date keys for "From" and "To" zones at midnight From time
    const baseInst = localToInstant(fromZ, yy, mm, dd, 0);
    const baseFromKey = dateKeyFor(fromZ, baseInst);

    for (let minutes=0; minutes<24*60; minutes+=step){
      const H = Math.floor(minutes/60);
      const M = minutes%60;

      // Compute the UTC instant representing From zone at given wall time
      const inst = new Date(localToInstant(fromZ, yy, mm, dd, H).getTime() + M*60000);

      // "To" representation
      const toParts = new Intl.DateTimeFormat('en-US', { timeZone: toZ, hour12: !use24, hour:'2-digit', minute:'2-digit', timeZoneName:'short' }).formatToParts(inst);
      const map = Object.fromEntries(toParts.map(p=>[p.type,p.value]));
      const toTime = `${map.hour}:${map.minute}` + (use24 ? '' : (` ${map.dayPeriod?.toUpperCase()||''}`));
      const toName = (map.timeZoneName||'').replace(/^GMT.*/,'').trim();
      const toKey = dateKeyFor(toZ, inst);

      // Offset difference at this instant
      const offTo = getOffsetMinutesForInstant(toZ, inst);
      const offFr = getOffsetMinutesForInstant(fromZ, inst);
      const diff = offTo - offFr;
      const sign = diff>=0?'+':'-';
      const ad = Math.abs(diff);
      const diffLabel = `${sign}${String(Math.floor(ad/60)).padStart(2,'0')}:${String(ad%60).padStart(2,'0')}`;

      // Day tag for To relative to From's base day
      const fromKeyAtInst = dateKeyFor(fromZ, inst);
      const rel = (new Date(toKey) - new Date(baseFromKey)) / 86400000; // rough
      let dayTag = '';
      if (toKey !== fromKeyAtInst){ // show only when calendar date differs
        const delta = (new Date(toKey) - new Date(fromKeyAtInst)) / 86400000;
        if (delta < 0) dayTag = '<span class="daytag prev">Prev day</span>';
        if (delta > 0) dayTag = '<span class="daytag next">Next day</span>';
      }

      const tr = document.createElement('tr');
      tr.style.borderTop = '1px solid #1f2530';
      const td1 = document.createElement('td'); td1.style.padding='8px 10px'; td1.textContent = labelTime(H,M,use24);
      const td2 = document.createElement('td'); td2.style.padding='8px 10px'; td2.innerHTML = `${toTime} ${toName? '('+toName+')':''} ${dayTag}`;
      const td3 = document.createElement('td'); td3.style.padding='8px 10px'; td3.textContent = diffLabel;
      tr.append(td1, td2, td3);
      tbody.appendChild(tr);
    }
  }

  document.getElementById('stepSel').addEventListener('change', build);
  document.getElementById('conv24h').addEventListener('change', build);
  document.getElementById('datePick').addEventListener('change', build);
  document.getElementById('from-input').addEventListener('change', build);
  document.getElementById('to-input').addEventListener('change', build);

  document.getElementById('swap').addEventListener('click', ()=>{
    const a = fromInput.value; fromInput.value = toInput.value; toInput.value = a; build();
  });
  document.getElementById('build').addEventListener('click', build);
  build();
})();