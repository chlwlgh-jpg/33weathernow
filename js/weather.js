// ===== Weather App - Shared Utilities =====

// ─── WMO Weather Codes ─────────────────────────────────
const WMO = {
  0:  { label: 'Clear Sky',            emoji: '☀️',  bg: 'sunny' },
  1:  { label: 'Mainly Clear',         emoji: '🌤️', bg: 'partly-cloudy' },
  2:  { label: 'Partly Cloudy',        emoji: '⛅',  bg: 'partly-cloudy' },
  3:  { label: 'Overcast',             emoji: '☁️',  bg: 'cloudy' },
  45: { label: 'Foggy',                emoji: '🌫️', bg: 'cloudy' },
  48: { label: 'Icy Fog',              emoji: '🌫️', bg: 'cloudy' },
  51: { label: 'Light Drizzle',        emoji: '🌦️', bg: 'rain' },
  53: { label: 'Drizzle',              emoji: '🌦️', bg: 'rain' },
  55: { label: 'Heavy Drizzle',        emoji: '🌦️', bg: 'rain' },
  61: { label: 'Light Rain',           emoji: '🌧️', bg: 'rain' },
  63: { label: 'Rain',                 emoji: '🌧️', bg: 'rain' },
  65: { label: 'Heavy Rain',           emoji: '🌧️', bg: 'heavy-rain' },
  71: { label: 'Light Snow',           emoji: '🌨️', bg: 'snow' },
  73: { label: 'Snow',                 emoji: '🌨️', bg: 'snow' },
  75: { label: 'Heavy Snow',           emoji: '❄️',  bg: 'snow' },
  77: { label: 'Snow Grains',          emoji: '❄️',  bg: 'snow' },
  80: { label: 'Rain Showers',         emoji: '🌦️', bg: 'rain' },
  81: { label: 'Rain Showers',         emoji: '🌦️', bg: 'rain' },
  82: { label: 'Violent Rain Showers', emoji: '⛈️', bg: 'storm' },
  85: { label: 'Snow Showers',         emoji: '🌨️', bg: 'snow' },
  86: { label: 'Heavy Snow Showers',   emoji: '🌨️', bg: 'snow' },
  95: { label: 'Thunderstorm',         emoji: '⛈️', bg: 'storm' },
  96: { label: 'Thunderstorm w/ Hail', emoji: '⛈️', bg: 'storm' },
  99: { label: 'Thunderstorm w/ Hail', emoji: '⛈️', bg: 'storm' },
};

const BG_GRADIENTS = {
  'sunny':         { day: 'from-amber-400 via-orange-400 to-rose-400',   night: 'from-indigo-900 via-violet-900 to-slate-900' },
  'partly-cloudy': { day: 'from-sky-400 via-blue-400 to-indigo-400',     night: 'from-slate-800 via-indigo-900 to-slate-900' },
  'cloudy':        { day: 'from-slate-400 via-slate-500 to-zinc-500',    night: 'from-zinc-800 via-slate-800 to-zinc-900' },
  'rain':          { day: 'from-slate-500 via-blue-600 to-blue-800',     night: 'from-slate-900 via-blue-950 to-zinc-900' },
  'heavy-rain':    { day: 'from-slate-600 via-blue-700 to-blue-900',     night: 'from-zinc-950 via-blue-950 to-slate-950' },
  'snow':          { day: 'from-sky-200 via-blue-200 to-slate-300',      night: 'from-slate-800 via-blue-900 to-indigo-950' },
  'storm':         { day: 'from-slate-700 via-zinc-700 to-slate-800',    night: 'from-zinc-950 via-slate-950 to-zinc-900' },
};

function wmo(code) {
  return WMO[code] || { label: 'Unknown', emoji: '❓', bg: 'cloudy' };
}

// ─── Meteocons (basmilius/weather-icons) ──────────────
function wiIconName(code, night = false) {
  const s = night ? 'night' : 'day';
  if (code === 0)                       return `clear-${s}`;
  if (code === 1 || code === 2)         return `partly-cloudy-${s}`;
  if (code === 3)                       return 'overcast';
  if (code === 45 || code === 48)       return `fog-${s}`;
  if ([51,53,55].includes(code))        return 'drizzle';
  if ([61,63].includes(code))           return 'rain';
  if (code === 65)                      return 'extreme-rain';
  if ([71,73].includes(code))           return 'snow';
  if ([75,77].includes(code))           return 'extreme-snow';
  if ([80,81].includes(code))           return `partly-cloudy-${s}-rain`;
  if (code === 82)                      return 'extreme-rain';
  if ([85,86].includes(code))           return `partly-cloudy-${s}-snow`;
  if (code === 95)                      return 'thunderstorms';
  if ([96,99].includes(code))           return 'thunderstorms-rain';
  return 'cloudy';
}
function wiUrl(code, night = false) {
  return `https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/${wiIconName(code, night)}.svg`;
}

function isNight(sunriseISO, sunsetISO) {
  const now  = Date.now();
  const rise = new Date(sunriseISO).getTime();
  const set  = new Date(sunsetISO).getTime();
  return now < rise || now > set;
}

function getBgGradient(code, sunriseISO, sunsetISO) {
  const bg    = wmo(code).bg;
  const h     = new Date().getHours();
  const night = sunriseISO ? isNight(sunriseISO, sunsetISO) : (h < 6 || h >= 20);
  return (BG_GRADIENTS[bg] || BG_GRADIENTS['cloudy'])[night ? 'night' : 'day'];
}

// ─── Date / Time Formatting ────────────────────────────
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function fmtHour(isoStr) {
  const h = new Date(isoStr).getHours();
  if (h === 0)  return 'Midnight';
  if (h === 12) return 'Noon';
  return h < 12 ? `${h} AM` : `${h - 12} PM`;
}

function fmtDay(isoDate) {
  const d     = new Date(isoDate + 'T12:00:00');
  const today = new Date();
  const diff  = Math.round((d - today) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  return DAYS[d.getDay()];
}

function fmtTime(isoStr) {
  const d = new Date(isoStr);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// ─── Wind Direction ────────────────────────────────────
const WIND_DIRS = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
function windDir(deg) { return WIND_DIRS[Math.round(deg / 22.5) % 16]; }

// ─── Temperature ───────────────────────────────────────
let tempUnit = localStorage.getItem('weather_unit') || 'C';
function setUnit(u) { tempUnit = u; localStorage.setItem('weather_unit', u); }
function toF(c) { return Math.round(c * 9 / 5 + 32); }
function dispTemp(c) {
  const v = Math.round(c);
  return tempUnit === 'F' ? `${toF(v)}°F` : `${v}°C`;
}
function dispTempNum(c) {
  return tempUnit === 'F' ? toF(Math.round(c)) : Math.round(c);
}

// ─── Air Quality ───────────────────────────────────────
async function fetchAirQuality(lat, lon) {
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality`
    + `?latitude=${lat}&longitude=${lon}`
    + `&current=pm10,pm2_5,ozone`
    + `&hourly=pm10,pm2_5,ozone`
    + `&forecast_days=1&timezone=auto`;
  const r = await fetch(url);
  if (!r.ok) throw new Error('Unable to fetch air quality');
  return r.json();
}

const AQI_LEVELS = {
  pm10:  [
    { max: 30,  label: 'Good',      color: '#4ade80', bg: 'bg-emerald-400/20', text: 'text-emerald-300' },
    { max: 80,  label: 'Moderate',  color: '#facc15', bg: 'bg-yellow-400/20',  text: 'text-yellow-300'  },
    { max: 150, label: 'Bad',       color: '#fb923c', bg: 'bg-orange-400/20',  text: 'text-orange-300'  },
    { max: Infinity, label: 'Very Bad', color: '#f87171', bg: 'bg-red-400/20', text: 'text-red-300'     },
  ],
  pm2_5: [
    { max: 15,  label: 'Good',      color: '#4ade80', bg: 'bg-emerald-400/20', text: 'text-emerald-300' },
    { max: 35,  label: 'Moderate',  color: '#facc15', bg: 'bg-yellow-400/20',  text: 'text-yellow-300'  },
    { max: 75,  label: 'Bad',       color: '#fb923c', bg: 'bg-orange-400/20',  text: 'text-orange-300'  },
    { max: Infinity, label: 'Very Bad', color: '#f87171', bg: 'bg-red-400/20', text: 'text-red-300'     },
  ],
  ozone: [
    { max: 60,  label: 'Good',      color: '#4ade80', bg: 'bg-emerald-400/20', text: 'text-emerald-300' },
    { max: 120, label: 'Moderate',  color: '#facc15', bg: 'bg-yellow-400/20',  text: 'text-yellow-300'  },
    { max: 180, label: 'Bad',       color: '#fb923c', bg: 'bg-orange-400/20',  text: 'text-orange-300'  },
    { max: Infinity, label: 'Very Bad', color: '#f87171', bg: 'bg-red-400/20', text: 'text-red-300'     },
  ],
};

function aqiLevel(type, value) {
  return AQI_LEVELS[type].find(l => value <= l.max) || AQI_LEVELS[type].at(-1);
}

// ─── Open-Meteo API ────────────────────────────────────
async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast`
    + `?latitude=${lat}&longitude=${lon}`
    + `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,precipitation,visibility`
    + `&hourly=temperature_2m,weather_code,precipitation_probability`
    + `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,wind_speed_10m_max`
    + `&forecast_days=10&timezone=auto&wind_speed_unit=ms`;
  const r = await fetch(url);
  if (!r.ok) throw new Error('Unable to fetch weather data');
  return r.json();
}

// ─── Nominatim Geocoding ───────────────────────────────
async function geocode(query) {
  const r = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=6`,
    { headers: { 'Accept-Language': 'en' } }
  );
  return r.json();
}

async function reverseGeocode(lat, lon) {
  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
      { headers: { 'Accept-Language': 'en' } }
    );
    const d = await r.json();
    const a = d.address || {};
    return a.city || a.town || a.county || a.state || d.display_name.split(',')[0];
  } catch { return 'Current Location'; }
}

// ─── Favorites ─────────────────────────────────────────
const Favs = {
  _key: 'weather_favs',
  all()              { return JSON.parse(localStorage.getItem(this._key) || '[]'); },
  add(name, lat, lon) {
    const list = this.all().filter(f => f.name !== name);
    list.unshift({ name, lat, lon });
    localStorage.setItem(this._key, JSON.stringify(list.slice(0, 10)));
  },
  remove(name)       {
    localStorage.setItem(this._key, JSON.stringify(this.all().filter(f => f.name !== name)));
  },
  has(name)          { return this.all().some(f => f.name === name); },
  count()            { return this.all().length; },
};

// ─── Last Location ─────────────────────────────────────
const LastLocation = {
  _key: 'weather_last',
  get()              { return JSON.parse(localStorage.getItem(this._key) || 'null'); },
  set(name, lat, lon){ localStorage.setItem(this._key, JSON.stringify({ name, lat, lon })); },
};

// ─── Navigation ────────────────────────────────────────
function renderNav(activePage) {
  const pages = [
    { id: 'index',  href: 'index.html',  label: 'Weather' },
    { id: 'cities', href: 'cities.html', label: 'Cities'  },
    { id: 'map',    href: 'map.html',    label: 'Map'     },
  ];
  const favCount = Favs.count();
  return `
  <nav id="main-nav" class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4">
    <a href="index.html" class="flex items-center gap-2 text-white font-bold text-lg tracking-tight">
      <img src="favicon.svg" alt="" class="w-7 h-7 rounded-md"/>
      <span>WeatherNow</span>
    </a>
    <div class="flex items-center gap-1 bg-white/10 backdrop-blur-md rounded-full px-1.5 py-1.5 border border-white/20">
      ${pages.map(p => `
        <a href="${p.href}" class="relative px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
          activePage === p.id
            ? 'bg-white text-slate-800'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }">
          ${p.label}
          ${p.id === 'cities' && favCount > 0
            ? `<span class="absolute -top-1 -right-1 w-4 h-4 bg-rose-400 text-white text-[10px] font-bold rounded-full flex items-center justify-center">${favCount}</span>`
            : ''}
        </a>
      `).join('')}
    </div>
  </nav>`;
}

// ─── Footer / Credits ──────────────────────────────────
function renderFooter() {
  return `
  <footer class="mt-12 pb-8 px-5 text-center text-xs text-white/40 leading-relaxed">
    <p class="mb-1">Data by
      <a href="https://open-meteo.com/" target="_blank" rel="noopener" class="underline hover:text-white/70">Open-Meteo</a> ·
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" class="underline hover:text-white/70">OpenStreetMap</a> ·
      <a href="https://www.rainviewer.com/" target="_blank" rel="noopener" class="underline hover:text-white/70">RainViewer</a> ·
      <a href="https://www.esri.com/" target="_blank" rel="noopener" class="underline hover:text-white/70">Esri</a>
    </p>
    <p>Icons by
      <a href="https://bas.dev/work/meteocons" target="_blank" rel="noopener" class="underline hover:text-white/70">Meteocons</a> ·
      Photos by
      <a href="https://unsplash.com/" target="_blank" rel="noopener" class="underline hover:text-white/70">Unsplash</a>
    </p>
  </footer>`;
}
