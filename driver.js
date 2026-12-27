const $ = s => document.querySelector(s);
const token = location.hash.slice(1);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let watch = null, last = 0, lock = null;
async function call(extra = {}) {
  const k = CONFIG.key, headers = { apikey: k, 'content-type': 'application/json' };
  if (k.startsWith('eyJ')) headers.authorization = 'Bearer ' + k;
  const r = await fetch(CONFIG.url + '/rest/v1/rpc/driver_api', { method: 'POST', headers, body: JSON.stringify({ p: { token, ...extra } }) });
  if (!r.ok) throw new Error('net');
  const d = await r.json(); if (d.error) throw new Error(d.error); return d;
}
const fail = e => {
  if (e.message === 'done' || e.message === 'notfound') { halt(); $('#ctl').hidden = true; $('#info').textContent = e.message === 'done' ? '✅ ይህ ትዕዛዝ ተዘግቷል። እናመሰግናለን!' : 'ሊንኩ አይሠራም።'; return true; }
  return false;
};
function halt() {
  if (watch !== null) navigator.geolocation.clearWatch(watch);
  watch = null; lock?.release().catch(() => {}); lock = null;
  $('#go').hidden = false; $('#stop').hidden = true;
}
const awake = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch {} };
$('#go').onclick = () => {
  if (!navigator.geolocation) return void ($('#state').textContent = 'ይህ ስልክ ሎኬሽን አይደግፍም');
  $('#go').hidden = true; $('#stop').hidden = false; $('#state').textContent = '⏳ ሎኬሽን በመፈለግ ላይ…'; last = 0; awake();
  watch = navigator.geolocation.watchPosition(async p => {
    if (Date.now() - last < 10000) return; last = Date.now();
    try { await call({ lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6) }); if (watch !== null) $('#state').textContent = `🟢 እየተላከ ነው (${new Date().toLocaleTimeString()}) — ይህን ገጽ አይዝጉ`; }
    catch (e) { if (!fail(e)) $('#state').textContent = '⚠️ ኢንተርኔት ተቋርጧል፤ እንደገና ይሞክራል'; }
  }, () => { halt(); $('#state').textContent = 'ሎኬሽን አልተፈቀደም። የስልኩን Location ያብሩና ይፍቀዱ።'; }, { enableHighAccuracy: true, maximumAge: 5000 });
};
$('#stop').onclick = async () => { halt(); $('#state').textContent = '⏹ ቆሟል'; try { await call({ stop: true }); } catch (e) { fail(e); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden && watch !== null) awake(); });
(async () => {
  try {
    const o = await call();
    $('#info').innerHTML = `<b>${esc(o.code)}</b><p>👤 ${esc(o.name)}<br>📍 ${esc(o.address)}<br>💰 ጠቅላላ ${esc(o.total)} ብር</p><a class="btn alt" href="tel:${esc(o.phone)}">📞 ${esc(o.phone)}</a>${/^https:\/\//.test(o.map) ? `<a class="btn alt" href="${esc(o.map)}" target="_blank" rel="noopener">🗺 የደንበኛውን ቦታ ክፈት</a>` : ''}`;
    $('#ctl').hidden = false;
  } catch (e) { if (!fail(e)) $('#info').textContent = 'መገናኘት አልተቻለም፤ ገጹን እንደገና ይክፈቱ።'; }
})();
