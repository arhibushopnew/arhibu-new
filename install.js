// "አፑን ጫን" card with the logo
(() => {
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const inApp = () => !!window.TelegramWebviewProxy || /FBAN|FBAV|Instagram|Line\/|; wv\)/.test(ua);
  const am = () => { try { return !(localStorage.getItem('lang') || '').includes('en'); } catch { return true; } };
  const later = () => { try { localStorage.setItem('installLater', Date.now()); } catch {} };
  const snoozed = () => { try { return Date.now() - localStorage.getItem('installLater') < 864e5; } catch { return false; } };
  let ev, box;
  const close = () => { box?.remove(); box = null; };
  function steps() {
    const a = am();
    if (inApp()) return a
      ? ['ከላይ ወይም ከታች ያለውን ⋮ / ⋯ ምልክት ይጫኑ', ios ? '“Open in Safari” ይምረጡ' : '“Open in Chrome” ይምረጡ', 'ከዚያ “አፑን ጫን” ይጫኑ']
      : ['Tap the ⋮ / ⋯ menu', ios ? 'Choose “Open in Safari”' : 'Choose “Open in Chrome”', 'Then tap “Install app”'];
    if (ios) return a
      ? ['የማጋራት ምልክቱን ⬆️ ይጫኑ', '“Add to Home Screen” ➕ ይምረጡ', 'ከላይ “Add” ይጫኑ']
      : ['Tap the Share button ⬆️', 'Choose “Add to Home Screen” ➕', 'Tap “Add”'];
    return a
      ? ['የማሰሻውን ⋮ ምልክት ይጫኑ', '“Install app” ወይም “Add to Home screen” ይምረጡ', '“Install” ይጫኑ']
      : ['Tap the browser ⋮ menu', 'Choose “Install app” or “Add to Home screen”', 'Tap “Install”'];
  }
  function show(help) {
    close();
    const a = am();
    box = document.createElement('div'); box.id = 'inst';
    box.innerHTML = `<button class="x" aria-label="close">✕</button>
      <div class="hd"><img src="icon-maskable.png" alt="ARHIBU"><div><b>ARHIBU አርሂቡ</b><small>${a ? 'ሱቁን እንደ አፕ ስልክዎ ላይ ይጫኑ፤ ነፃ ነው' : 'Put the shop on your phone. It is free'}</small></div></div>
      ${help ? `<ol>${steps().map(s => `<li>${s}</li>`).join('')}</ol>` : ''}
      ${help && android && inApp() ? `<a class="go" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">${a ? 'በ Chrome ክፈት' : 'Open in Chrome'}</a>` : ''}
      ${help ? '' : `<button class="go">⬇ ${a ? 'አፑን ጫን' : 'Install app'}</button>`}`;
    document.body.append(box);
    box.querySelector('.x').onclick = () => { later(); close(); };
    const b = box.querySelector('button.go'); if (b) b.onclick = point;
  }
  let pulse = false;
  const mark = () => {
    const b = pulse && document.querySelector('#install:not(.pulse)');
    if (b) { b.classList.add('pulse'); setTimeout(() => b.scrollIntoView({ block: 'center', behavior: 'smooth' }), 100); }
  };
  // ካርዱ ሲነካ ወደ አካውንት ወስዶ "አፑን ጫን" ቁልፍን ያሳያል
  function point() { close(); later(); pulse = true; location.hash = '#/account'; mark(); }
  async function install() {
    pulse = false; document.querySelector('#install')?.classList.remove('pulse');
    if (!ev) {
      // Telegram ውስጥ ከሆነ መጫን አይቻልም፤ በ Chrome ተመሳሳዩን ቦታ ይከፍታል
      if (android && !new URLSearchParams(location.search).has('install')) {
        setTimeout(() => { if (!document.hidden) show(true); }, 1800);
        location.href = `intent://${location.host}${location.pathname}?install=1#Intent;scheme=https;package=com.android.chrome;end`;
        return;
      }
      return show(true);
    }
    const e = ev; ev = null; close(); e.prompt();
    if ((await e.userChoice).outcome !== 'accepted') later();
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; });
  addEventListener('appinstalled', () => { close(); later(); });
  window.installApp = install;
  new MutationObserver(mark).observe(document.getElementById('view'), { childList: true, subtree: true });
  if (!standalone() && new URLSearchParams(location.search).has('install')) return point();
  if (!standalone() && (ios || android)) setTimeout(() => { if (!box && !snoozed()) show(false); }, 2500);
})();
