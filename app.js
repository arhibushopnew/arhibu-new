const T = {
am:{home:'መነሻ',sell:'እቃዎን ይሸጡ',sellsub:'አዲስ ወይም ያገለገለ እቃ',sellgo:'ይላኩ',rules:'ደንብ',rule1:'ከተሸጠው ዋጋ 20% ሱቁ ይወስዳል፤ 80% ለእርስዎ ይሆናል።',rule2:'እቃው በሱቁ ተፈትሾ ከተቀበለ በኋላ ብቻ ይለጠፋል፤ ዋጋው በስምምነት ሊስተካከል ይችላል።',rule3:'የራስዎ ያልሆነ፣ የተሰረቀ፣ የተከለከለ ወይም ሐሰተኛ እቃ መላክ አይቻልም።',sname:'የእቃው ስም',cnew:'አዲስ',cused:'ያገለገለ',sprice:'የመሸጫ ዋጋ (ብር)',sdesc:'ዝርዝር፦ ሁኔታው፣ መጠን፣ ቀለም፣ ያለበት ቦታ...',scontact:'ተጨማሪ ስልክ ወይም Telegram (አማራጭ)',sphotos:'ፎቶዎች (ከ1 እስከ 4)',agree:'20% እንደሚወሰድ እና ደንቡን አውቄ ተስማምቻለሁ',ssend:'እቃውን ላክ',ourcut:'የሱቁ ድርሻ',yourget:'እርስዎ የሚያገኙት',max4:'ቢበዛ 4 ፎቶ',sgot:'ደርሶናል፤ ፈትሸን እናሳውቅዎታለን',mysell:'የላኳቸው እቃዎች',sell_new:'⏳ በመጠባበቅ ላይ',sell_listed:'✅ ሱቁ ላይ ወጥቷል',sell_rejected:'❌ አልተቀበልነውም',shareit:'ይህን ምርት ያጋሩ',sharephoto:'ከነፎቶው አጋራ',coming:'አድራሹ በመንገድ ላይ ነው',away:'ከእርስዎ ያለው ቀጥተኛ ርቀት',km:'ኪ.ሜ',justnow:'አሁን የተዘመነ',minago:'ደቂቃ በፊት',pickarea:'የማድረሻ አካባቢ ይምረጡ',fee:'የማድረሻ ክፍያ',locbtn:'📍 ያለሁበትን ሎኬሽን ላክ',locok:'✅ ሎኬሽን ተያይዟል (ለማዘመን ይንኩ)',locfail:'ሎኬሽን አልተገኘም፤ የስልኩን Location ያብሩና ይፍቀዱ',loclink:'ወይም የ Google Maps ሊንክ (አማራጭ)',start:'ይዘዙ',reqsub:'በፎቶ፣ በጽሑፍ ወይም በድምፅ ይዘዙ',welcome:'የእንኳን ደህና መጡ መልዕክት',rec:'ድምፅ ቅዳ (እስከ 2 ደቂቃ)',recstop:'አቁም',recdel:'ሰርዝ',voice:'ድምፅ ተልኳል',err_mic:'ማይክሮፎን አልተፈቀደም፤ በ Chrome ወይም Safari ይክፈቱ',err_empty:'ጽሑፍ ወይም ድምፅ ያስገቡ',listen:'ያዳምጡ',req:'የሚፈልጉትን እቃ ይዘዙ',reqhint:'ሱቁ ውስጥ የሌለ እቃ በፎቶ ወይም በጽሑፍ ይዘዙ፤ ዋጋውን በቻት እንነጋገራለን።',reqtext:'የሚፈልጉት እቃ (ዓይነት፣ ቀለም፣ ቁጥር/መጠን…)',reqqty:'ብዛት',reqphoto:'ፎቶ (ከጋለሪ ይምረጡ፤ አማራጭ)',reqsend:'ትዕዛዙን ላክ',reqtitle:'ልዩ ትዕዛዝ',reqgot:'ትዕዛዝዎ ደርሷል፤ እዚሁ እንመልስልዎታለን',photo:'ፎቶ ተልኳል',chat:'እርዳታ / አስተያየት',regfirst:'ለማዘዝ መጀመሪያ በስምና በስልክ ይመዝገቡ',payto:'መጀመሪያ ይክፈሉ፣ ከዚያ ማረጋገጫውን ያስገቡ',shot:'የክፍያ screenshot (ከጋለሪ ይምረጡ)',txid:'ወይም Transaction ID',attach:'screenshot ካለዎት በቴሌግራም/ዋትሳፕ ላይም ያያይዙት',type:'መልዕክትዎን ይጻፉ…',hello:'ሰላም! ምን እንርዳዎት? ከታች ይምረጡ ወይም ይጻፉልን።',qpay:'እንዴት እከፍላለሁ?',apay:'ጋሪ ውስጥ ወደተዘረዘረው ቴሌብር ወይም ባንክ ይክፈሉ፤ screenshot ወይም Transaction ID አስገብተው ትዕዛዝ ይላኩ።',qtrack:'ትዕዛዜ የት ደረሰ?',atrack:'“ትዕዛዝ ተከታተል” ውስጥ የትዕዛዝ ቁጥርና ስልክዎን ያስገቡ፤ ወይም አካውንት → ትዕዛዞቼ።',you:'እርስዎ',shop:'አርሂቡ',err_proof:'የክፍያ screenshot ወይም ትክክለኛ Transaction ID ያስገቡ',err_used_proof:'ይህ የክፍያ ማረጋገጫ ከዚህ በፊት ጥቅም ላይ ውሏል',err_filetype:'ፎቶ ብቻ ይምረጡ (JPG, PNG)',err_toobig:'ፎቶው ከ5MB በላይ ነው',deals:'ቅናሾች',best:'ተፈላጊ ምርቶች',track:'ትዕዛዝ ተከታተል',featured:'የተመረጡ ምርቶች',viewall:'ሁሉንም ይመልከቱ',shopnow:'አሁን ይግዙ',h1:'የሚፈልጉት ሁሉ፣',h2:'በአንድ ቦታ',h3:'ከአርሂቡ በመተማመን ይግዙ',s1:'ማድረስ',s1d:'ወደ አድራሻዎ',s2:'ክፍያ',s2d:'ቴሌብር ወይም ባንክ',s3:'ድጋፍ',s3d:'በቴሌግራምና ዋትሳፕ',quick:'ፈጣን ሊንኮች',care:'የደንበኛ አገልግሎት',follow:'ይከተሉን',news:'አዳዲስ ቅናሾች በኢሜይል',email:'ኢሜይልዎ',sub:'ተመዝገብ',faq:'ተደጋጋሚ ጥያቄዎች',returns:'የመመለሻ ፖሊሲ',privacy:'የግላዊነት ፖሊሲ',code:'የትዕዛዝ ቁጥር (AR-…)',err_notfound:'ትዕዛዙ አልተገኘም',cats:'ምድቦች',cart:'ጋሪ',wish:'የወደድኩት',acct:'አካውንት',search:'ምርት ይፈልጉ…',all:'ሁሉም',more:'ተጨማሪ',add:'ወደ ጋሪ',etb:'ብር',out:'አልቋል',low:'የቀሩት {n} ብቻ',empty:'ምንም የለም',total:'ጠቅላላ',checkout:'ትዕዛዝ',name:'ስም',phone:'ስልክ (09… / 07…)',address:'አድራሻ',note:'ማስታወሻ (አማራጭ)',method:'የክፍያ ዘዴ',cod:'ሲደርስ',telebirr:'ቴሌብር',bank:'ባንክ',full:'ሙሉ ክፍያ',deposit:'ቀብድ',now:'የሚከፈለው',place:'ትዕዛዝ ላክ',done:'ትዕዛዝዎ ተመዝግቧል',send:'ትዕዛዙን ለሱቁ ለመላክ አንዱን ይጫኑ',copy:'ቅዳ',copied:'ተቀድቷል',payinfo:'ከፍለው ደረሰኙን ይላኩ። ሱቁ ሲያረጋግጥ “ተከፍሏል” ይሆናል።',noacct:'ቁጥሩ ገና አልተለጠፈም፤ ሱቁን ያነጋግሩ',register:'ይመዝገቡ',login:'ይግቡ',pin:'ሚስጥር ቁጥር (PIN፣ 4–6 አሃዝ)',logout:'ውጣ',myorders:'ትዕዛዞቼ',reviews:'ግምገማዎች',write:'ግምገማ ይጻፉ',submit:'ላክ',needlogin:'ለመገምገም ይግቡ',about:'ስለ እኛ',contact:'አግኙን',install:'አፑን ጫን',ios:'በማሰሻው ማውጫ “Add to Home Screen” ይምረጡ',link:'ሊንክ ቅዳ',share:'ያጋሩ',
 err_invalid:'መረጃውን በትክክል ይሙሉ',err_color:'የምርቱን ከለር ይምረጡና እንደገና ወደ ጋሪ ያስገቡ',err_stock:'በቂ ክምችት የለም',err_gone:'ምርቱ የለም',err_exists:'ስልኩ ተመዝግቧል፤ ይግቡ',err_wrong:'ስልክ ወይም PIN ተሳስቷል',err_too_many:'ብዙ ሙከራ፤ ቆይተው ይሞክሩ',err_auth:'እባክዎ ይግቡ',err_error:'ስህተት ተፈጥሯል',
 pending:'በመጠባበቅ',confirmed:'ተረጋግጧል',shipped:'ተልኳል',delivered:'ደርሷል',cancelled:'ተሰርዟል',unpaid:'አልተከፈለም',deposit_paid:'ቀብድ ተከፍሏል',paid:'ተከፍሏል',refunded:'ተመላሽ'},
en:{home:'Home',sell:'Sell your item',sellsub:'New or used items',sellgo:'Send',rules:'Rules',rule1:'The shop keeps 20% of the selling price; you get 80%.',rule2:'Items are listed only after the shop checks and accepts them; the price may be adjusted by agreement.',rule3:'No items that are not yours, stolen, prohibited or counterfeit.',sname:'Item name',cnew:'New',cused:'Used',sprice:'Selling price (ETB)',sdesc:'Details: condition, size, colour, location...',scontact:'Extra phone or Telegram (optional)',sphotos:'Photos (1 to 4)',agree:'I accept the rules and the 20% commission',ssend:'Send item',ourcut:'Shop share',yourget:'You receive',max4:'At most 4 photos',sgot:'Received. We will check it',mysell:'Your items',sell_new:'⏳ Waiting',sell_listed:'✅ Listed in the shop',sell_rejected:'❌ Not accepted',shareit:'Share this product',sharephoto:'Share with photo',coming:'Your delivery is on the way',away:'Straight-line distance to you',km:'km',justnow:'Updated just now',minago:'min ago',pickarea:'Choose delivery area',fee:'Delivery fee',locbtn:'📍 Send my location',locok:'✅ Location attached (tap to update)',locfail:'Location unavailable. Turn on Location and allow it',loclink:'or a Google Maps link (optional)',start:'Start Request',reqsub:'Order with a photo, text or voice',welcome:'Welcome message',rec:'Record voice (up to 2 min)',recstop:'Stop',recdel:'Delete',voice:'Voice sent',err_mic:'Microphone blocked. Open in Chrome or Safari',err_empty:'Type a message or record voice',listen:'Listen',req:'Request an item',reqhint:'Ask for an item that is not in the shop, with a photo or text. We agree on the price in chat.',reqtext:'What you want (type, colour, size…)',reqqty:'Quantity',reqphoto:'Photo (from gallery, optional)',reqsend:'Send request',reqtitle:'Special order',reqgot:'Request received. We will reply here',photo:'Photo sent',chat:'Help / Feedback',regfirst:'Register with your name and phone to order',payto:'Pay first, then add your proof',shot:'Payment screenshot (choose from gallery)',txid:'or Transaction ID',attach:'Attach your screenshot on Telegram/WhatsApp too',type:'Type your message…',hello:'Hello! How can we help? Pick below or write to us.',qpay:'How do I pay?',apay:'Pay to the Telebirr or bank account shown in the cart, add a screenshot or Transaction ID, then place the order.',qtrack:'Where is my order?',atrack:'Use “Track Order” with your order number and phone, or Account → My orders.',you:'You',shop:'ARHIBU',err_proof:'Add a payment screenshot or a valid Transaction ID',err_used_proof:'This payment proof was already used',err_filetype:'Choose an image (JPG, PNG)',err_toobig:'Image is over 5MB',deals:'Deals',best:'Best Sellers',track:'Track Order',featured:'Featured Products',viewall:'View all products',shopnow:'Shop Now',h1:'Everything You Need,',h2:'All in One Place',h3:'Shop with confidence at ARHIBU',s1:'Delivery',s1d:'To your address',s2:'Payment',s2d:'Telebirr or bank',s3:'Support',s3d:'On Telegram and WhatsApp',quick:'Quick Links',care:'Customer Care',follow:'Follow Us',news:'Get new deals by email',email:'Your email address',sub:'Subscribe',faq:'FAQs',returns:'Return Policy',privacy:'Privacy Policy',code:'Order number (AR-…)',err_notfound:'Order not found',cats:'Categories',cart:'Cart',wish:'Wishlist',acct:'Account',search:'Search products…',all:'All',more:'More',add:'Add to cart',etb:'ETB',out:'Sold out',low:'Only {n} left',empty:'Nothing here yet',total:'Total',checkout:'Order',name:'Name',phone:'Phone (09… / 07…)',address:'Address',note:'Note (optional)',method:'Payment method',cod:'On delivery',telebirr:'Telebirr',bank:'Bank',full:'Pay in full',deposit:'Deposit',now:'To pay',place:'Place order',done:'Your order is saved',send:'Tap one to send the order to the shop',copy:'Copy',copied:'Copied',payinfo:'Pay, then send the receipt. It shows “Paid” once the shop confirms.',noacct:'Number not posted yet; contact the shop',register:'Register',login:'Log in',pin:'PIN (4–6 digits)',logout:'Log out',myorders:'My orders',reviews:'Reviews',write:'Write a review',submit:'Send',needlogin:'Log in to review',about:'About us',contact:'Contact',install:'Install app',ios:'Use “Add to Home Screen” in your browser menu',link:'Copy link',share:'Share',
 err_invalid:'Please fill in the details correctly',err_color:'Choose the colour again and add it to the cart',err_stock:'Not enough stock',err_gone:'Product unavailable',err_exists:'Phone already registered; log in',err_wrong:'Wrong phone or PIN',err_too_many:'Too many tries; wait a while',err_auth:'Please log in',err_error:'Something went wrong',
 pending:'Pending',confirmed:'Confirmed',shipped:'Shipped',delivered:'Delivered',cancelled:'Cancelled',unpaid:'Unpaid',deposit_paid:'Deposit paid',paid:'Paid',refunded:'Refunded'}};
let lang = get('lang','am'), cart = get('cart',{}), wish = get('wish',[]), user = get('user',null), S, q = '', cat = '', slide = 0, timer, placed;
const t = k => T[lang][k] || k, L = (o,a,e) => o[lang === 'am' ? a : e] || o[a] || o[e], etb = n => `${money(n)} ${t('etb')}`;
// ጋሪ ውስጥ ከለር ያለው ምርት "id~ከለር" ተብሎ ይያዛል
const pid = k => String(k).split('~')[0], colorOf = k => String(k).split('~')[1] || '';
const prod = id => S.products.find(p => p.id === pid(id));
const picked = {};
const colorsOf = p => Array.isArray(p.colors) ? p.colors.filter(c => c && c.am) : [];
const colorName = (p, am) => { const c = colorsOf(p).find(x => x.am === am); return c ? (lang === 'en' && c.en) || c.am : am; };
const swatch = c => /^#[0-9a-f]{6}$/i.test(c.hex) ? c.hex : '#888';
// ፎቶ ያላቸው ምርጫዎች፦ ‹ › እየተደረገ (ወይም በጣት እየተንሸራተተ) ይታያሉ
function colorPicker(p) {
  const list = colorsOf(p); if (!list.length) return '';
  if (list.length === 1) picked[p.id] = list[0].am;
  const on = c => c.am === picked[p.id] ? 'on' : '', am = lang === 'am';
  const car = list.some(c => c.img) ? `<div class="car"><div class="ctrack">${list.map((c, i) => `<div class="cslide ${on(c)}" data-am="${esc(c.am)}">
    ${c.img ? `<img src="${esc(c.img)}" alt="${esc(colorName(p, c.am))}" loading="lazy">` : `<span class="cblank" style="background:${swatch(c)}"></span>`}
    <div class="cname">${c.hex ? `<i style="background:${swatch(c)}"></i>` : ''}${esc(colorName(p, c.am))}<small>${i + 1} / ${list.length}</small></div>
    <button type="button" class="csel" data-color="${esc(c.am)}"><span class="no">${am ? 'ይሄን ምረጥ' : 'Select this one'}</span><span class="yes">✓ ${am ? 'ተመርጧል' : 'Selected'}</span></button></div>`).join('')}</div>
    ${list.length > 1 ? `<button type="button" class="cnav prev" data-cgo="-1" aria-label="previous"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button><button type="button" class="cnav next" data-cgo="1" aria-label="next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>` : ''}</div>` : '';
  return `<div class="colors"><b>${am ? 'ይምረጡ' : 'Choose one'} (${list.length})</b>${car}<div class="chips">${list.map(c => `<button type="button" class="chip ${on(c)}" data-color="${esc(c.am)}">${c.hex ? `<i style="background:${swatch(c)}"></i>` : ''}${esc(colorName(p, c.am))}</button>`).join('')}</div></div>`;
}
const slideTo = (am, smooth) => { const t = $('.ctrack'), el = t && $$('.cslide', t).find(x => x.dataset.am === am); if (el) t.scrollTo({ left: el.offsetLeft - t.offsetLeft, behavior: smooth ? 'smooth' : 'auto' }); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cgo]'); if (!b) return;
  const t = $('.ctrack'), n = t.children.length, now = Math.round(t.scrollLeft / t.clientWidth);
  t.scrollTo({ left: ((now + Number(b.dataset.cgo) + n) % n) * t.clientWidth, behavior: 'smooth' });
});
const oops = e => toast(T[lang]['err_' + e.message] || t('err_error'));
const stockTag = p => p.stock < 1 ? `<span class="out">${t('out')}</span>` : p.stock <= 5 ? `<span class="low">⚠ ${t('low').replace('{n}',p.stock)}</span>` : '';
const priceTag = p => `<div class="price"><b>${etb(p.final)}</b>${p.discount ? `<s>${money(p.price)}</s>` : ''}</div>`;
const VIDEO = /\.(mp4|webm)$/i;
// ዋና ፎቶ የሌለው ምርት ዝርዝር ላይ የመጀመሪያውን ምርጫ ፎቶ ያሳያል
const cover = p => p.photos[0] || (Array.isArray(p.colors) ? p.colors.find(c => c.img)?.img : '');
const photo = (u,p) => u && VIDEO.test(u) ? `<video src="${esc(u)}#t=0.1" muted playsinline preload="metadata"></video>` : u ? `<img src="${esc(u)}" alt="${esc(L(p,'nameAm','nameEn'))}" loading="lazy">` : '🛍️';
const card = p => `<div class="card"><a href="#/p/${p.id}"><div class="frame">${photo(cover(p),p)}</div></a>${p.discount?`<span class="off">-${p.discount}%</span>`:''}
<button class="heart" data-wish="${p.id}">${wish.includes(p.id)?'♥':'♡'}</button><a href="#/p/${p.id}">${esc(L(p,'nameAm','nameEn'))}</a>
${p.count?`<span class="stars">★ ${p.rating.toFixed(1)} <span class="mut">(${p.count})</span></span>`:''}${priceTag(p)}${stockTag(p)}
<button class="alt" data-add="${p.id}" ${p.stock<1?'disabled':''}>${svg('cart')} ${t('add')}</button></div>`;
const grid = a => a.length ? `<div class="grid">${a.map(card).join('')}</div>` : `<p class="mut">${t('empty')}</p>`;
const PATHS = {clothes:'M8 3L2 7l3 5 2-1v10h10V11l2 1 3-5-6-4c-1 3-7 3-8 0z',shoes:'M2 9c3 2 5 1 6-2l4 4 7 3c3 1 3 3 3 4H2zM2 19h20v2H2z',bags:'M8 8V6a4 4 0 018 0v2h3l2 13H3L5 8zm2 0h4V6a2 2 0 00-4 0z',electronics:'M4 5h16v11H4zM2 18h20v2H2z',home:'M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3a3 3 0 00-2 3H7a3 3 0 00-2-3zM2 12a2 2 0 014 0v3h12v-3a2 2 0 014 0v6h-2v2h-2v-2H6v2H4v-2H2z',other:'M3 8h4C4 4 10 2 12 7c2-5 8-3 5 1h4v4H3zM4 13h7v8H4zM13 13h7v8h-7z',more:'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',house:'M2 11l10-9 10 9-2 2v8h-5v-6H9v6H4v-8z',tag:'M3 3h9l9 9-9 9-9-9zm4 3a1.6 1.6 0 100 3 1.6 1.6 0 000-3z',star:'M12 2l3 7 7 .6-5.3 4.7L18.5 22 12 18l-6.5 4 1.8-7.7L2 9.6 9 9z',truck:'M2 5h12v11H2zM15 9h4l3 4v3h-7zM6 16a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm11 0a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',info:'M12 2a10 10 0 100 20 10 10 0 000-20zm-1.5 4h3v3h-3zm0 5h3v7h-3z',mail:'M2 5h20l-10 8zM2 7.5l10 8 10-8V19H2z',cart:'M2 3h4l1 3h15l-3 9H8L4.5 5H2zM9 17a2 2 0 100 4 2 2 0 000-4zm9 0a2 2 0 100 4 2 2 0 000-4z',send:'M2 11L22 2l-4 19-6-5-3 4v-6l9-8-11 7z'};
const svg = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[k]}"/></svg>`;
const catTile = c => `<a class="tile ${cat===c.id?'on':''}" href="#/" data-cat="${c.id}">${PATHS[c.id]?`<div class="pic">${svg(c.id)}</div>`:c.image?`<img src="${esc(c.image)}" alt="">`:`<div class="pic">${esc(c.icon)}</div>`}<span>${esc(L(c,'am','en'))}</span></a>`;
const filtered = () => S.products.filter(p => (!cat || p.category===cat) && (p.nameAm+' '+p.nameEn+' '+p.descAm+' '+p.descEn).toLowerCase().includes(q.toLowerCase()));
const head = (title, link) => `<div class="head"><h2>★ ${title}</h2>${link?`<a href="#/all">${t('viewall')} →</a>`:''}</div>`;
function home() {
  return `${S.settings.welcomeAudio ? `<button class="light full" id="welcome" data-src="${esc(S.settings.welcomeAudio)}">▶️ ${t('welcome')}</button>` : ''}<div id="top10"></div><div id="board"></div>
  <div class="tiles">${S.categories.slice(0,6).map(catTile).join('')}<a class="tile" href="#/cats"><div class="pic">${svg('more')}</div><span>${t('more')}</span></a></div>
  <div id="results">${head(q || cat ? (L(S.categories.find(c=>c.id===cat)||{},'am','en') || t('all')) : t('featured'), true)}<div id="list">${grid(q || cat ? filtered() : S.products.slice(-10).reverse())}</div></div>
  <a class="delivery" href="#/track"><img src="delivery.jpg" alt="Fast & Reliable Global Delivery" loading="lazy"></a>
  <a class="btn full reqbtn" href="#/request"><span>📦</span><div><b>${t('req')}</b><small>${t('reqsub')}</small></div><em>${t('start')} →</em></a>
  <a class="btn full reqbtn sellbtn" href="#/sell"><span>🏷️</span><div><b>${t('sell')}</b><small>${t('sellsub')}</small></div><em>${t('sellgo')} →</em></a>
  ${channelButtons()}
  <div class="strip">${[['🚚','s1'],['🛡️','s2'],['🎧','s3']].map(([i,k])=>`<div><i>${i}</i><p><b>${t(k)}</b><br>${t(k+'d')}</p></div>`).join('')}</div>`;
}
const FX = ['slide', 'zoom', 'fade', 'flip', 'wipe', 'circle'];
// ከላይ ያለው የ10 ፎቶ ማሳያ (ከቪዲዮ/ማስታወቂያ ቦታው የተለየ ነው)
const SLIDES = ['all','all','all','all','deals','all','all','request','https://t.me/ARHIBUSHOP1','all']
  .map((l, i) => ({ src: `slide-${String(i + 1).padStart(2, '0')}.jpg`, link: l.startsWith('http') ? l : '#/' + l }));
let topAt = 0, topTimer;
function top10() {
  const el = $('#top10'); clearTimeout(topTimer); if (!el) return;
  el.innerHTML = SLIDES.map(x => `<a href="${x.link}" draggable="false"${x.link.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><img data-src="${lang === 'en' ? x.src.replace(/slide-(?!01)/, 'slide-en-') : x.src}" alt="ARHIBU Market" draggable="false"></a>`).join('')
    + `<div class="dots">${SLIDES.map((_, i) => `<i data-to="${i}"></i>`).join('')}</div>`;
  const n = SLIDES.length, links = $$('a', el);
  const show = to => {
    if (!el.isConnected) return;
    topAt = (to + n) % n;
    // ፎቶው የሚወርደው ተራው ሲደርስ ብቻ ነው (ዳታ ለመቆጠብ)
    for (const k of [topAt, (topAt + 1) % n]) { const im = $('img[data-src]', links[k]); if (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); } }
    links.forEach((a, i) => a.classList.toggle('on', i === topAt));
    $$('.dots i', el).forEach((d, i) => d.classList.toggle('on', i === topAt));
    clearTimeout(topTimer); topTimer = setTimeout(() => show(topAt + 1), 4500);
  };
  let x0 = null, dragged = false;
  el.onpointerdown = e => { x0 = e.clientX; dragged = false; };
  el.onpointerup = e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; dragged = Math.abs(dx) > 10; if (Math.abs(dx) > 30) show(topAt + (dx < 0 ? 1 : -1)); };
  el.onclick = e => { const d = e.target.closest('[data-to]'); if (d) show(Number(d.dataset.to)); else if (dragged) e.preventDefault(); };
  show(topAt);
}
function board() {
  const el = $('#board'); clearTimeout(timer); if (!el) return;
  const b = S.banners;
  if (!b.length) { el.remove(); return; }
  el.className = 'board slider';
  el.innerHTML = b.map(x => `<div class="slide">${AUDIO.test(x.src) ? `<div class="aud"><img src="${esc(S.settings.logo || 'logo.png')}" alt="" draggable="false"><button data-play>▶️ ${t('listen')}</button><audio src="${esc(x.src)}" preload="none"></audio></div>`
    : x.video ? `<video src="${esc(x.src)}" muted loop playsinline preload="metadata"></video><button class="snd" data-snd aria-label="sound">🔇</button>` : `<img src="${esc(x.src)}" alt="" draggable="false">`}</div>`).join('')
    + (b.length > 1 ? `<button class="nav prev" data-go="-1" aria-label="previous">‹</button><button class="nav next" data-go="1" aria-label="next">›</button><div class="dots">${b.map((_,i)=>`<i data-to="${i}"></i>`).join('')}</div>` : '');
  const n = b.length, slides = $$('.slide', el);
  const show = (to, dir = 1) => {
    clearTimeout(timer);
    const from = slides.findIndex(x => x.classList.contains('on')); slide = ((to % n) + n) % n;
    el.style.setProperty('--d', dir);
    slides.forEach((x, i) => { x.className = 'slide' + (i === slide ? ' on ' + (from < 0 || from === slide ? '' : 'fx-' + FX[slide % FX.length]) : i === from ? ' old' : '');
      const v = $('video', x), au = $('audio', x);
      if (au && i !== slide) au.pause();
      if (v) { v.muted = true; $('[data-snd]', x).textContent = '🔇'; if (i !== slide) v.pause(); else { v.currentTime = 0; v.play().catch(() => {}); } } });
    $$('.dots i', el).forEach((d, i) => d.classList.toggle('on', i === slide));
    wait(AUDIO.test(b[slide].src) ? 6000 : b[slide].video ? 30000 : 4500);
  };
  // ድምፅ እየተሰማ ከሆነ እስኪያልቅ አይቀየርም
  const wait = ms => { clearTimeout(timer); if (n > 1) timer = setTimeout(() => el.isConnected && show(slide + 1), ms); };
  const sound = e => {
    const x = slides[slide], au = $('audio', x), v = $('video', x), p = e.target.closest('[data-play]');
    if (p) { if (au.paused) { au.play().catch(() => {}); clearTimeout(timer); p.textContent = '⏸'; au.onended = () => show(slide + 1); } else { au.pause(); p.textContent = '▶️ ' + t('listen'); wait(6000); } }
    const s = e.target.closest('[data-snd]');
    if (s) { v.muted = !v.muted; s.textContent = v.muted ? '🔇' : '🔊'; if (v.muted) wait(30000); else { hello.pause(); clearTimeout(timer); } v.play().catch(() => {}); }
  };
  let x0 = null;
  el.onpointerdown = e => { x0 = e.target.closest('button, .dots') ? null : e.clientX; };
  el.onpointerup = e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (n > 1 && Math.abs(dx) > 30) { const d = dx < 0 ? 1 : -1; show(slide + d, d); } };
  el.onclick = e => { sound(e); const g = e.target.closest('[data-go]'), d = e.target.closest('[data-to]');
    if (g) show(slide + Number(g.dataset.go), Number(g.dataset.go)); else if (d) show(Number(d.dataset.to), Number(d.dataset.to) > slide ? 1 : -1); };
  show(slide);
}
const channels = s => [['Telegram Channel', s.telegramChannel, '#229ED9'], ['WhatsApp Channel', s.whatsappChannel, '#16a34a']].filter(x => /^https:\/\//.test(x[1] || ''));
const channelButtons = () => channels(S.settings).map(([n,u,c]) => `<a class="btn full chan" style="background:${c};color:#fff" href="${esc(u)}" target="_blank" rel="noopener">${svg('send')} ${n}</a>`).join('');
function shell(page) {
  const s = S.settings, n = Object.values(cart).reduce((a,b)=>a+b,0), logo = esc(s.logo || 'logo.png');
  const nav = [['','home','house'],['deals','deals','tag'],['best','best','star'],['track','track','truck'],['about','about','info'],['contact','contact','mail']];
  if (!$('.search')) $('#top').innerHTML = `<div class="wrap"><a class="brand" href="#/"></a><form class="search" id="searchf"><input id="q" type="search"><button aria-label="search"><svg class="ic" viewBox="0 0 24 24"><path d="M10 2a8 8 0 105 14l5 6 2-2-6-5A8 8 0 0010 2zm0 3a5 5 0 110 10 5 5 0 010-10z"/></svg></button></form><div class="hlinks"></div><button id="share" class="ghost" aria-label="share">⤴</button><button id="lang" class="ghost"></button></div><div class="menu"></div>`;
  $('.brand').innerHTML = `<img src="${logo}" alt="ARHIBU Market"><b class="word">ARHIBU<i>Market</i><small>Shop Global. Live Better.</small></b>`;
  $('#q').placeholder = t('search'); if (document.activeElement !== $('#q')) $('#q').value = q; $('#lang').textContent = lang === 'am' ? 'EN' : 'አማ';
  if (!$('#fab')) document.body.insertAdjacentHTML('beforeend', '<a id="fab" href="#/chat" aria-label="chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/></svg></a>');
  $('.hlinks').innerHTML = `<a href="#/account">👤 ${t('acct')}</a><a href="#/wish">♡ ${t('wish')} (${wish.length})</a><a href="#/cart">🛒 ${t('cart')} (${n})</a>`;
  $('.menu').innerHTML = `<a class="allc" href="#/cats">☰ ${t('cats')}</a>` + nav.map(([h,k,i])=>`<a href="#/${h}" class="${page===h?'on':''}">${svg(i)} ${t(k)}</a>`).join('');
  const link = (h,k) => `<a href="#/${h}">${t(k)}</a>`, info = (h,k,field) => s[field+'Am'] || s[field+'En'] ? link(h,k) : '';
  const social = [...channels(s),['Telegram',`https://t.me/${s.telegram}`],['Facebook',s.facebook],['YouTube',s.youtube],['TikTok',s.tiktok],['Instagram',s.instagram]].filter(x=>x[1]);
  if (document.activeElement?.name !== 'email') $('#foot').innerHTML = `<div class="cols"><div><img src="${logo}" alt=""></div><div><h4>${t('quick')}</h4>${link('','home')}${link('deals','deals')}${link('best','best')}${link('about','about')}</div>
  <div><h4>${t('care')}</h4>${link('contact','contact')}${link('chat','chat')}${link('track','track')}${info('faq','faq','faq')}${info('returns','returns','return')}${info('privacy','privacy','privacy')}</div>
  <div><h4>${t('follow')}</h4>${social.map(([a,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${a}</a>`).join('')}</div>
  <form id="subf"><h4>${t('news')}</h4><input name="email" type="email" required placeholder="${t('email')}"><button>${t('sub')}</button></form></div><div class="copy">© ${new Date().getFullYear()} ARHIBU Market · አርሂቡ</div>`;
}
const ico = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const SHARE_ICONS = { tg: 'M3 11l18-7-3 16-6-4-3 3v-5l9-7-11 6z', wa: 'M4 20l1.3-4A8 8 0 1 1 8 18.7zM9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1.2-.5-2-1.300-2.500-2.500l1-1-1-2z', photo: 'M4 8h4l2-3h4l2 3h4v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z' };
// አረንጓዴ ማስታወቂያዎች፦ ነፃ ዴሊቨሪ ህግ፣ የቅንብር መስመሮች እና በ * የሚጀምሩ የምርት መግለጫ መስመሮች
const STAR = /^\s*\*\s*/;
const freeRule = () => ({ qty: Number(S.settings.freeQty) || 0, min: Number(S.settings.freeMin) || 0 });
const isFree = (pieces, sum) => { const r = freeRule(); return (r.qty > 0 && pieces >= r.qty) || (r.min > 0 && sum > r.min); };
function offers(p) {
  const r = freeRule(), am = lang === 'am', list = [];
  if (r.qty > 0) list.push(am ? `${r.qty} እና ከዚያ በላይ ለሚገዛ ነፃ ዴሊቨሪ` : `Free delivery when you buy ${r.qty} or more`);
  if (r.min > 0) list.push(am ? `ከ ${money(r.min)} ብር በላይ ነፃ ዴሊቨሪ` : `Free delivery on orders over ${money(r.min)} ETB`);
  list.push(...String(L(S.settings, 'offersAm', 'offersEn') || '').split('\n'), ...String(L(p, 'descAm', 'descEn') || '').split('\n').filter(l => STAR.test(l)).map(l => l.replace(STAR, '')));
  const out = list.map(x => x.trim()).filter(Boolean);
  return out.length ? `<div class="offers">${out.map(x => `<div class="offer">🎁 ${rich(x)}</div>`).join('')}</div>` : '';
}
const plainDesc = p => String(L(p, 'descAm', 'descEn') || '').split('\n').filter(l => !STAR.test(l)).join('\n').trim();
function detail(id) {
  const p = prod(id); if (!p) return `<p>${t('err_gone')}</p>`;
  loadReviews(id);
  const share = (k, label) => `<button type="button" class="sh-${k}" data-pshare="${k}" data-id="${p.id}">${ico(SHARE_ICONS[k])}<span>${label}</span></button>`;
  const top = !p.photos.length && colorsOf(p).some(c => c.img);
  if (picked[p.id]) setTimeout(() => slideTo(picked[p.id]));
  return `<div class="pd">${top ? `<div class="box">${colorPicker(p)}</div>` : ''}<div class="gallery" ${top ? 'hidden' : ''}>${(top?[]:p.photos.length?p.photos:['']).map(u=>`<div class="frame">${VIDEO.test(u) ? `<video data-auto src="${esc(u)}" muted loop playsinline preload="metadata"></video><button class="snd" data-mute aria-label="sound">🔇</button>` : photo(u,p)}</div>`).join('')}</div>
  <div class="box pinfo"><h2>${esc(L(p,'nameAm','nameEn'))}</h2><div class="pline">${priceTag(p)} ${p.discount?`<span class="low">-${p.discount}%</span>`:''} ${stockTag(p)}</div>
  ${plainDesc(p)?`<p class="pdesc">${rich(plainDesc(p))}</p>`:''}${offers(p)}${top ? '' : colorPicker(p)}<div class="row buy"><button class="grow" data-add="${p.id}" ${p.stock<1?'disabled':''}>${svg('cart')} ${t('add')}</button><button class="light" data-wish="${p.id}">${wish.includes(p.id)?'♥':'♡'}</button></div></div>
  <div class="box"><h3>${t('shareit')}</h3><div class="shares">${share('tg','Telegram')}${share('wa','WhatsApp')}${share('photo',t('sharephoto'))}</div></div>
  <div class="box"><h3>${t('reviews')}</h3><div id="rev"></div>${user?`<details><summary class="btn light">${t('write')}</summary><form id="rform" data-id="${p.id}"><select name="stars">${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select><textarea name="text" rows="2"></textarea><button>${t('submit')}</button></form></details>`:`<a class="btn light" href="#/account">${t('needlogin')}</a>`}</div></div>`;
}
// የምርት ማጋሪያ፦ ስም፣ ዋጋ እና ወደ ምርቱ የሚወስድ ሊንክ
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-pshare]'); if (!b) return;
  const p = prod(b.dataset.id); if (!p) return;
  const url = `${location.origin}${location.pathname}#/p/${p.id}`;
  const price = Math.round(p.price * (100 - (p.discount || 0))) / 100;
  const text = `🛍 ${L(p, 'nameAm', 'nameEn')}\n💰 ${etb(price)}${p.discount ? ` (-${p.discount}%)` : ''}`;
  const enc = encodeURIComponent, to = b.dataset.pshare;
  if (to === 'tg') return void window.open(`https://t.me/share/url?url=${enc(url)}&text=${enc(text)}`, '_blank', 'noopener');
  if (to === 'wa') return void window.open(`https://wa.me/?text=${enc(`${text}\n👉 ${url}`)}`, '_blank', 'noopener');
  // ከነፎቶው፦ የስልኩን ማጋሪያ ይከፍታል
  const full = `${text}\n👉 ${url}`, photo = p.photos.find(u => !VIDEO.test(u)) || cover(p);
  try {
    let files = [];
    if (photo && navigator.canShare) {
      const blob = await (await fetch(photo)).blob();
      files = [new File([blob], `arhibu.${(blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg')}`, { type: blob.type })];
      if (!navigator.canShare({ files })) files = [];
    }
    if (navigator.share) return await navigator.share(files.length ? { files, text: full } : { text: full });
  } catch (x) { if (x.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(full); toast(t('copied')); } catch { prompt('', full); }
});
async function loadReviews(id) {
  const a = await api('/api/reviews/'+id).catch(()=>[]), el = $('#rev');
  if (el) el.innerHTML = a.map(r=>`<p><span class="stars">${'★'.repeat(r.stars)}</span> <b>${esc(r.name)}</b><br>${esc(r.text)}</p>`).join('') || `<p class="mut">${t('empty')}</p>`;
}
const regForm = () => `<form class="box" id="auth"><h3>${t('regfirst')}</h3><input name="name" required placeholder="${t('name')}"><input name="phone" type="tel" required placeholder="${t('phone')}"><button class="full">${t('register')}</button></form>`;
function accounts(method) {
  const s = S.settings, a = method === 'bank' ? [s.bank || t('bank'), s.bankAccount, s.bankName] : ['Telebirr', s.telebirr, s.telebirrName];
  return a[1] ? `<div class="row"><div class="grow">${esc(a[0])}: <b>${esc(a[1])}</b><br><span class="mut">${esc(a[2])}</span></div><button type="button" class="light" data-copy="${esc(a[1])}">${t('copy')}</button></div>` : `<p class="out">${t('noacct')}</p>`;
}
// የማድረሻ አካባቢዎች፦ በአንድ መስመር "ስም=ዋጋ"
const areas = () => String(S.settings.deliveryAreas || '').split('\n').map(l => l.match(/^\s*([^=]*[^=\s])\s*=\s*(\d{1,6})\s*$/)).filter(Boolean).map(m => ({ name: m[1], fee: Number(m[2]) }));
function deliveryFields(f) {
  if (S.settings.deliveryAreas === undefined) return '';
  const a = areas();
  return `${a.length ? `<select name="area" id="area" required><option value="">${t('pickarea')}</option>${a.map(x => `<option value="${esc(x.name)}" data-fee="${x.fee}" ${f.area === x.name ? 'selected' : ''}>${esc(x.name)} — ${etb(x.fee)}</option>`).join('')}</select>` : ''}
  <button type="button" class="light full" id="gps">${f.loc ? t('locok') : t('locbtn')}</button><input type="hidden" name="loc" value="${esc(f.loc)}">
  <input name="link" type="url" placeholder="${t('loclink')}" value="${esc(f.link)}">`;
}
// ክፍያው ሲቀየር ጠቅላላው ይዘምናል
function totals() {
  const form = $('#order'); if (!form) return;
  const free = isFree(Number(form.dataset.pieces), Number(form.dataset.sum));
  const fee = free ? 0 : Number($('#area', form)?.selectedOptions[0]?.dataset.fee || 0), total = Number(form.dataset.sum) + fee;
  $('#otot', form).textContent = etb(total); $('#ofull', form).textContent = etb(total);
  $('#odep', form).textContent = etb(Math.ceil(total * S.settings.depositPct / 100));
  $('#ofee', form).textContent = fee ? `${t('fee')}: ${etb(fee)}` : '';
}
function cartView() {
  const items = Object.entries(cart).filter(([id]) => prod(id));
  if (!items.length) return `<h2>${t('cart')}</h2><p class="mut">${t('empty')}</p>`;
  const total = items.reduce((s,[id,n]) => s + prod(id).final*n, 0), s = S.settings, f = get('form',{});
  const list = items.map(([id,n])=>{const p=prod(id);return `<div class="box row"><div class="grow"><b>${esc(L(p,'nameAm','nameEn'))}${colorOf(id) ? ' · ' + esc(colorName(p, colorOf(id))) : ''}</b><br>${etb(p.final)} ${stockTag(p)}</div>
  <button class="light" data-qty="${id}" data-d="-1">−</button><b>${n}</b><button class="light" data-qty="${id}" data-d="1">+</button><button class="light" data-qty="${id}" data-d="-999999">🗑</button></div>`}).join('');
  return `<h2>${t('cart')}</h2>${list}${!user ? regForm() : `<form class="box" id="order" data-sum="${total}" data-pieces="${items.reduce((a,[,n]) => a + n, 0)}"><h3>${t('total')}: <span id="otot">${etb(total)}</span></h3><p class="mut" id="ofee"></p>${isFree(items.reduce((a,[,n]) => a + n, 0), total) ? `<div class="offers"><div class="offer">🎁 ${lang === 'am' ? 'ነፃ ዴሊቨሪ አግኝተዋል!' : 'You get free delivery!'}</div></div>` : ''}<p>👤 ${esc(user.name)} · ${esc(user.phone)}</p>
  <input name="address" required placeholder="${t('address')}" value="${esc(f.address)}"><textarea name="note" placeholder="${t('note')}"></textarea>${deliveryFields(f)}
  <label><input type="radio" name="plan" value="full" checked>${t('full')} (<span id="ofull">${etb(total)}</span>)</label><br><label><input type="radio" name="plan" value="deposit">${t('deposit')} ${s.depositPct}% (<span id="odep">${etb(Math.ceil(total*s.depositPct/100))}</span>)</label>
  <p><b>${t('method')}</b></p><select name="method" id="method"><option value="telebirr">${t('telebirr')}</option><option value="bank">${t('bank')}</option></select>
  <div id="payacc">${accounts('telebirr')}</div><p><b>${t('payto')}</b></p>
  <label>${t('shot')}<input type="file" name="screenshot" accept="image/jpeg,image/png,image/webp"></label><input name="txid" placeholder="${t('txid')}" autocapitalize="characters">
  <button class="full">${t('place')}</button></form>`}`;
}
let chatTimer;
const VOICE = /\[voice:[0-9a-f-]{36}\.(?:m4a|weba|ogg)\]/g;
let voice, recorder;
const recBox = () => { voice = null; return `<div class="rec"><button type="button" class="light" data-rec>🎤 ${t('rec')}</button></div>`; };
async function record(box) {
  if (recorder?.state === 'recording') return recorder.stop();
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return toast(t('err_mic')); }
  const type = ['audio/mp4', 'audio/webm', 'audio/ogg'].find(x => MediaRecorder.isTypeSupported(x)), parts = [];
  const r = recorder = new MediaRecorder(stream, { mimeType: type, audioBitsPerSecond: 32000 }), btn = $('[data-rec]', box);
  let s = 0; const label = () => btn.textContent = `⏹ ${t('recstop')} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / 2:00`;
  const tick = setInterval(() => { s++; label(); if (s >= 120 || !box.isConnected) r.stop(); }, 1000); label();
  r.ondataavailable = e => parts.push(e.data);
  r.onstop = () => {
    clearInterval(tick); stream.getTracks().forEach(x => x.stop()); if (!box.isConnected) return;
    voice = new Blob(parts, { type });
    box.innerHTML = `<audio controls src="${URL.createObjectURL(voice)}"></audio><button type="button" class="light" data-recdel>🗑 ${t('recdel')}</button>`;
  };
  r.start();
}
document.addEventListener('click', e => {
  const box = e.target.closest('.rec'); if (!box) return;
  if (e.target.closest('[data-rec]')) record(box);
  if (e.target.closest('[data-recdel]')) box.outerHTML = recBox();
});
const voiceTag = async () => {
  if (recorder?.state === 'recording') { await new Promise(ok => { recorder.addEventListener('stop', ok, { once: true }); recorder.stop(); }); }
  return voice ? ` [voice:${await uploadReceipt(voice)}]` : '';
};
// ደንበኛው ሲነካ ብቻ ይሰማል (ስልኮች በራሱ መጫወትን ይከለክላሉ)
const hello = new Audio();
const helloLabel = () => { const b = $('#welcome'); if (b) b.textContent = `${hello.paused ? '▶️' : '⏸'} ${t('welcome')}`; };
hello.onplay = hello.onpause = hello.onended = helloLabel;
document.addEventListener('click', e => {
  const b = e.target.closest('#welcome'); if (!b) return;
  if (!hello.paused) return hello.pause();
  if (hello.src !== b.dataset.src) hello.src = b.dataset.src;
  $$('#board audio').forEach(x => x.pause());
  $$('video').forEach(x => x.muted = true);
  $$('.snd').forEach(x => x.textContent = '🔇');
  hello.play().catch(() => toast(t('err_error')));
});
// የምርት ቪዲዮ ሲታይ ይጫወታል፤ ሲታለፍ ይቆማል
const seen = new IntersectionObserver(list => list.forEach(x => {
  const v = x.target;
  if (x.intersectionRatio >= .6) v.play().catch(() => {});
  else { v.pause(); v.muted = true; const b = v.parentElement.querySelector('[data-mute]'); if (b) b.textContent = '🔇'; }
}), { threshold: [0, .6] });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mute]'); if (!b) return;
  const v = b.parentElement.querySelector('video'); v.muted = !v.muted; b.textContent = v.muted ? '🔇' : '🔊';
  if (!v.muted) hello.pause();
  v.play().catch(() => {});
});
const PHOTO = /\[photo:([0-9a-f-]{36}\.(?:jpg|png|webp))\]/g;
// ሱቁ ውስጥ የሌለ እቃ ማዘዣ፤ ወደ ቻት ይላካል
const requestView = () => !user ? regForm() : `<form class="box" id="reqf"><h2>📦 ${t('req')}</h2><p class="mut">${t('reqhint')}</p>
  <textarea name="item" rows="4" maxlength="800" placeholder="${t('reqtext')}"></textarea><input name="qty" type="number" min="1" max="999" value="1" aria-label="${t('reqqty')}">
  ${recBox()}<label>${t('reqphoto')}<input name="photo" type="file" accept="image/*"></label><button class="full">${t('reqsend')}</button></form>`;
// ደንበኞች እቃቸውን የሚሸጡበት፤ ሱቁ 20% ይወስዳል
const COMMISSION = 20;
function sellView() {
  if (!user) return regForm();
  rpc('sell_mine', { token: user.token }).then(r => { const el = $('#mysell'); if (el && r.list.length) el.innerHTML = `<h3>${t('mysell')}</h3>` + r.list.map(x => `<p><b>${esc(x.name)}</b> — ${etb(x.price)}<br><span class="mut">${t('sell_' + x.status)}${x.at ? ' · ' + new Date(x.at).toLocaleString() : ''}</span></p>`).join(''); }).catch(() => {});
  return `<div class="box rules"><h3>📜 ${t('rules')}</h3><p>• <b>${t('rule1')}</b></p><p>• ${t('rule2')}</p><p>• ${t('rule3')}</p></div>
  <form class="box" id="sellf"><h2>🏷️ ${t('sell')}</h2>
  <input name="name" required maxlength="100" placeholder="${t('sname')}">
  <select name="category">${S.categories.map(c => `<option value="${esc(c.id)}">${esc(L(c, 'am', 'en'))}</option>`).join('')}</select>
  <select name="cond"><option value="new">${t('cnew')}</option><option value="used">${t('cused')}</option></select>
  <input name="price" id="sprice" type="number" min="1" max="9999999" required placeholder="${t('sprice')}">
  <p class="mut" id="scalc"></p>
  <input name="qty" type="number" min="1" max="999" value="1" aria-label="${t('reqqty')}">
  <textarea name="desc" rows="4" maxlength="600" placeholder="${t('sdesc')}"></textarea>
  <input name="contact" maxlength="60" placeholder="${t('scontact')}">
  <label>${t('sphotos')}<input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple required></label>
  <label><input type="checkbox" name="agree" value="true" required> ${t('agree')}</label>
  <button class="full">${t('ssend')}</button></form><div class="box" id="mysell"></div>`;
}
document.addEventListener('input', e => {
  if (e.target.id !== 'sprice') return;
  const v = Math.max(0, Math.round(Number(e.target.value) || 0)), cut = Math.round(v * COMMISSION) / 100;
  $('#scalc').textContent = v ? `${t('ourcut')} (${COMMISSION}%): ${etb(cut)} · ${t('yourget')}: ${etb(v - cut)}` : '';
});
// ትልቅ የስልክ ፎቶ ከ5MB እንዳያልፍ እናሳንሳለን
async function shrink(file) {
  const img = await createImageBitmap(file).catch(() => null); if (!img) return file;
  const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(ok => c.toBlob(b => ok(b || file), 'image/jpeg', .85));
}
async function loadChat() {
  clearTimeout(chatTimer); if (!$('#msgs')) return;
  const a = await api('/api/chat').catch(() => null), el = $('#msgs'); if (!el) return;
  if (a && el.dataset.n !== String(a.length)) { el.dataset.n = a.length; el.innerHTML = a.map(m => `<div class="msg ${m.admin?'':'me'}"><b>${t(m.admin?'shop':'you')}</b><br>${esc(m.text).replace(PHOTO, '📷 ' + t('photo')).replace(VOICE, '🎤 ' + t('voice')).replace(AVOICE, (_, n) => `<br><audio controls preload="none" src="${CONFIG.url}/storage/v1/object/public/media/${n}"></audio>`)}<br><small class="mut">${new Date(m.at).toLocaleString()}</small></div>`).join(''); el.lastElementChild?.scrollIntoView({block:'nearest'}); }
  chatTimer = setTimeout(loadChat, 8000);
}
function chatView() {
  setTimeout(loadChat);
  return `<div class="box"><h2>💬 ${t('chat')}</h2><div class="msg">${t('hello')}</div><div class="row">${['qpay','qtrack'].map(k=>`<button class="light" data-faq="${k}">${t(k)}</button>`).join('')}</div><div id="faq"></div><div id="msgs"></div>
  <form id="chatf" class="row"><input class="grow" name="text" maxlength="900" placeholder="${t('type')}"><button>${t('submit')}</button>${recBox()}</form></div>`;
}
const message = o => [`ARHIBU ${o.code}`, ...o.items.map(i=>`• ${L(i,'nameAm','nameEn')} × ${i.qty} = ${etb(i.price*i.qty)}`), `${t('total')}: ${etb(o.total)}`,
  `${t('method')}: ${t(o.method)} — ${t(o.plan)} (${etb(o.due)})`, `${t('name')}: ${o.name}`, `📞 ${o.phone}`, `📍 ${o.address}`, o.txid && `Transaction ID: ${o.txid}`, o.note].filter(Boolean).join('\n');
function doneView() {
  if (!placed) return home();
  const m = encodeURIComponent(message(placed)), s = S.settings;
  return `<div class="box"><h2>✅ ${t('done')}</h2><h1>${esc(placed.code)}</h1><p>${t('send')}</p>
  <a class="btn alt full" target="_blank" rel="noopener" href="https://t.me/${esc(s.telegram)}?text=${m}">Telegram @${esc(s.telegram)}</a>
  <a class="btn full" style="background:#16a34a" target="_blank" rel="noopener" href="https://wa.me/251${esc(s.whatsapp.replace(/^0/,''))}?text=${m}">WhatsApp ${esc(s.whatsapp)}</a>
  <button class="light full" data-copy="${esc(message(placed))}">${t('copy')}</button><p class="mut">${t('attach')}</p></div>`;
}
function account() {
  const links = `<div class="box"><div class="row"><a class="btn light" href="#/about">${t('about')}</a><a class="btn light" href="#/contact">${t('contact')}</a><button class="alt" id="install">⬇ ${t('install')}</button></div></div>`;
  if (!user) return `${regForm()}${links}`;
  api('/api/my-orders',{token:user.token}).then(a => { const el = $('#orders'); if (el) el.innerHTML = a.map(o=>`<div class="box ${o.status==='delivered'?'s-done':o.payment==='paid'?'s-paid':o.payment==='deposit_paid'?'s-dep':''}"><b>${esc(o.code)}</b> · ${new Date(o.at).toLocaleString()}<br>${o.items.map(i=>`${esc(L(i,'nameAm','nameEn'))} × ${i.qty}`).join(', ')}<br><b>${etb(o.total)}</b><br><span class="mut">${t(o.status)} · ${t(o.payment)}</span></div>`).join('') || `<p class="mut">${t('empty')}</p>`; })
    .catch(e => { if (e.status === 401) { user = null; put('user',null); render(); } });
  return `<div class="box row"><div class="grow"><h2>${esc(user.name)}</h2>${esc(user.phone)}</div><button class="light" id="logout">${t('logout')}</button></div><h3>${t('myorders')}</h3><div id="orders"></div>${links}`;
}
const shareView = () => `<div class="box"><h2>${t('share')}</h2><img class="qr" src="${qrData()}" alt="QR"><button class="full" data-copy="${siteUrl()}">${t('link')}</button>
<a class="btn alt full" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(siteUrl())}">Telegram</a><a class="btn full" style="background:#16a34a" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(siteUrl())}">WhatsApp</a></div>`;
function render() {
  // የማስታወቂያ ቁልፍ ወደ መነሻ ገጽ ይወስዳል
  if (location.hash === '#/p/home') history.replaceState(null, '', '#/');
  const [, page = '', id] = location.hash.split('/'), s = S.settings;
  const text = (k,f) => () => `<div class="box"><h2>${t(k)}</h2><p style="white-space:pre-wrap">${rich(L(s,f+'Am',f+'En'))}</p></div>`;
  const list = (k,a) => () => head(t(k)) + grid(a());
  const views = { '':home, chat:chatView, request:requestView, sell:sellView,
    all:list('featured',()=>filtered()), deals:list('deals',()=>S.products.filter(p=>p.discount).sort((a,b)=>b.discount-a.discount)), best:list('best',()=>S.products.filter(p=>p.sold).sort((a,b)=>b.sold-a.sold)),
    faq:text('faq','faq'), returns:text('returns','return'), privacy:text('privacy','privacy'),
    track:()=>`<form class="box" id="trackf"><h2>${t('track')}</h2><input name="code" required placeholder="${t('code')}"><input name="phone" type="tel" required placeholder="${t('phone')}"><button>${t('track')}</button><div id="tres"></div></form><div class="box" id="live" hidden></div>`, p:()=>detail(id), cart:cartView, done:doneView, account, share:shareView,
    cats:()=>`<h2>${t('cats')}</h2><div class="grid">${S.categories.map(catTile).join('')}</div>`,
    wish:()=>`<h2>${t('wish')}</h2>${grid(S.products.filter(p=>wish.includes(p.id)))}`,
    about:()=>`<div class="box"><h2>${t('about')}</h2><p style="white-space:pre-wrap">${rich(L(s,'aboutAm','aboutEn'))}</p></div>`,
    contact:()=>`<div class="box"><h2>${t('contact')}</h2><p>${esc(L(s,'addressAm','addressEn'))}</p><p><a class="btn alt" href="https://t.me/${esc(s.telegram)}">Telegram @${esc(s.telegram)}</a></p><p><a class="btn" href="tel:${esc(s.whatsapp)}">📞 ${esc(s.whatsapp)}</a></p>${channelButtons()}</div>` };
  $('#view').innerHTML = (views[page] || home)(); top10(); board(); totals(); helloLabel(); seen.disconnect(); $$('video[data-auto]').forEach(v => seen.observe(v));
  document.documentElement.lang = lang; shell(page); tabs(); applyTheme(s);
}
const ICON = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
function tabs() {
  const page = location.hash.split('/')[1] || '', n = Object.values(cart).reduce((a,b)=>a+b,0);
  $('#tabs').innerHTML = [['',ICON('<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>'),'home'],['cats',ICON('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),'cats'],['cart',ICON('<path d="M3 4h2l2.5 11h10L20 7H6M9 20h.01M17 20h.01"/>'),'cart',n],['wish',ICON('<path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14.5 12 20 12 20z"/>'),'wish',wish.length],['account',ICON('<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6"/>'),'acct']]
    .map(([h,i,k,c])=>`<a href="#/${h}" class="${page===h?'on':''}"><i>${i}</i>${t(k)}${c?`<em>${c}</em>`:''}</a>`).join('');
}
function setQty(id, n) { const p = prod(id); // ክምችቱ ለሁሉም ከለር አንድ ላይ ነው
  const others = Object.entries(cart).reduce((a, [k, v]) => k !== id && pid(k) === pid(id) ? a + v : a, 0); n = Math.min(n, (p?.stock || 0) - others); n > 0 ? cart[id] = n : delete cart[id]; put('cart',cart); }
document.addEventListener('input', e => { if (e.target.id === 'q') { q = e.target.value; const h = location.hash.split('/')[1] || ''; if (h && h !== 'all') location.hash = '#/all'; else if ($('#list')) $('#list').innerHTML = grid(filtered()); else $('#view .grid, #view > .mut')?.replaceWith(document.createRange().createContextualFragment(grid(filtered()))); }
  const f = e.target.closest('#order'); if (f) put('form', Object.fromEntries(['address','area','loc','link'].filter(k=>f.elements[k]).map(k=>[k,f.elements[k].value]))); });
let taps = 0, lastTap = 0;
document.addEventListener('click', e => {
  if (!e.target.closest('.brand, footer img')) return;
  taps = Date.now() - lastTap < 1500 ? taps + 1 : 1; lastTap = Date.now();
  if (taps >= 7) { taps = 0; location.href = 'dashboard.html'; }
});
document.addEventListener('change', e => { if (e.target.id === 'area') totals(); });
document.addEventListener('click', e => {
  const b = e.target.closest('#gps'); if (!b) return;
  if (!navigator.geolocation) return toast(t('locfail'));
  b.textContent = '⏳';
  navigator.geolocation.getCurrentPosition(p => {
    const v = `${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`;
    b.form.elements.loc.value = v; b.textContent = t('locok');
    put('form', { ...get('form', {}), loc: v });
  }, () => { b.textContent = t('locbtn'); toast(t('locfail')); }, { enableHighAccuracy: true, timeout: 15000 });
});
document.addEventListener('change', e => { if (e.target.id === 'method') $('#payacc').innerHTML = accounts(e.target.value); });
document.addEventListener('click', e => { const k = e.target.closest('[data-faq]')?.dataset.faq; if (k) $('#faq').innerHTML = `<div class="msg">${t('a' + k.slice(1))}</div>`; });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-add],[data-color],[data-wish],[data-qty],[data-cat],[data-copy],#lang,#share,#logout,#install'); if (!b) return;
  const d = b.dataset;
  if (d.color !== undefined) { // ገጹን ሳይቀይር ምርጫውን ያሳያል
    picked[pid(location.hash.split('/')[2])] = d.color;
    $$('.chip').forEach(x => x.classList.toggle('on', x.dataset.color === d.color)); $$('.cslide').forEach(x => x.classList.toggle('on', x.dataset.am === d.color));
    if (b.classList.contains('chip')) slideTo(d.color, true); return; }
  if (d.add) { const p = prod(d.add), list = colorsOf(p);
    if (list.length === 1) picked[p.id] = list[0].am;
    const onPage = location.hash === '#/p/' + p.id, color = onPage || list.length === 1 ? picked[p.id] : '';
    if (list.length && !list.some(c => c.am === color)) { if (!onPage) location.hash = '#/p/' + p.id; return toast(lang === 'am' ? 'መጀመሪያ ከለር ይምረጡ' : 'Choose a colour first'); }
    const key = list.length ? `${p.id}~${color}` : p.id, total = Object.entries(cart).reduce((a, [k, v]) => pid(k) === p.id ? a + v : a, 0);
    if (total >= p.stock) return toast(t('err_stock')); setQty(key, (cart[key] || 0) + 1); tabs(); shell(location.hash.split('/')[1] || ''); return toast('✓ ' + t('cart')); }
  if (d.copy) { try { await navigator.clipboard.writeText(d.copy); toast(t('copied')); } catch { prompt(t('copy'), d.copy); } return; }
  if (d.cat !== undefined) { cat = cat === d.cat ? '' : d.cat; q = ''; return location.hash === '#/' ? render() : void (location.hash = '#/'); }
  if (b.id === 'share') return void (location.hash = '#/share');
  if (b.id === 'install') return void installApp();
  if (d.wish) { wish = wish.includes(d.wish) ? wish.filter(x=>x!==d.wish) : [...wish,d.wish]; put('wish',wish); }
  if (d.qty) setQty(d.qty, cart[d.qty] + Number(d.d));
  if (b.id === 'lang') { lang = lang === 'am' ? 'en' : 'am'; put('lang',lang); }
  if (b.id === 'logout') { user = null; put('user',null); }
  render();
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, data = Object.fromEntries(new FormData(f)), btn = e.submitter || $('button',f); if (!btn) return; btn.disabled = true;
  try {
    if (f.id === 'searchf') { if ((location.hash.split('/')[1]||'') !== 'all') location.hash = '#/all'; }
    if (f.id === 'subf') { await api('/api/subscribe', {method:'POST', body:data}); f.reset(); toast('✓'); }
    if (f.id === 'trackf') { const o = await api('/api/track', {method:'POST', body:data}); $('#tres').innerHTML = `<h3>${esc(o.code)}</h3><p>${t(o.status)} · ${t(o.payment)}<br>${etb(o.total)}</p>`; follow(data); }
    if (f.id === 'reqf') {
      if (!data.item.trim() && !voice && recorder?.state !== 'recording') throw new Error('empty');
      const clip = await voiceTag();
      const pic = data.photo?.size ? ` [photo:${await uploadReceipt(await shrink(data.photo))}]` : '';
      await api('/api/chat', {method:'POST', token:user?.token, body:{text:`🛒 ${t('reqtitle')}\n${data.item}\n${t('reqqty')}: ${data.qty}${pic}${clip}`}});
      voice = null;
      location.hash = '#/chat'; toast(t('reqgot'));
    }
    if (f.id === 'sellf') {
      const files = [...f.elements.photos.files];
      if (files.length > 4) { toast(t('max4')); btn.disabled = false; return; }
      const photos = [];
      for (const x of files) photos.push(await uploadReceipt(await shrink(x)));
      await rpc('sell_item', { ...data, photos, token: user.token });
      toast(t('sgot')); render();
    }
    if (f.id === 'chatf') {
      if (!data.text.trim() && !voice && recorder?.state !== 'recording') throw new Error('empty');
      const clip = await voiceTag();
      await api('/api/chat', {method:'POST', body:{text:(data.text.trim() + clip).trim()}, token:user?.token}); f.reset(); $('.rec', f).outerHTML = recBox(); await loadChat(); }
    if (f.id === 'auth') { user = await api('/api/register', {method:'POST', body:data}); put('user',user); render(); }
    if (f.id === 'rform') { await api('/api/reviews/'+f.dataset.id, {method:'POST', body:{...data, stars:Number(data.stars)}, token:user.token}); await load(); }
    if (f.id === 'order') {
      if (!data.screenshot?.size && !/^[A-Za-z0-9-\s]{6,}$/.test(data.txid || '')) throw new Error('proof');
      placed = await api('/api/orders', {method:'POST', token:user?.token, body:{...data, items:Object.entries(cart).filter(([id])=>prod(id)).map(([id,qty])=>({id:pid(id),qty,color:colorOf(id)||undefined}))}});
      cart = {}; put('cart',cart); await load(false); location.hash = '#/done';
    }
  } catch (err) { oops(err); if (err.message === 'auth') { user = null; put('user',null); render(); } if (['stock','gone'].includes(err.message)) { await load(false); if (err.id) Object.keys(cart).filter(k => pid(k) === err.id).forEach(k => setQty(k, cart[k])); render(); }
    if (err.message === 'color') { cart = Object.fromEntries(Object.entries(cart).filter(([k]) => { const p = prod(k); return p && (!colorsOf(p).length || colorsOf(p).some(c => c.am === colorOf(k))); })); put('cart', cart); await load(false); render(); } }
  btn.disabled = false;
});
// የአድራሹ ላይቭ ቦታ፤ በየ15 ሰከንዱ ይዘምናል (ገጹ ሲዘጋ ይቆማል)
let liveTimer;
async function follow(who) {
  clearTimeout(liveTimer);
  const el = $('#live'); if (!el) return;
  let d = null;
  if (!document.hidden) { try { d = await rpc('live_track', who); } catch {} }
  if (!el.isConnected) return;
  if (d && typeof d.lat === 'number') {
    const m = String(d.map || '').match(/q=(-?[\d.]+),(-?[\d.]+)$/), r = x => x * Math.PI / 180;
    const km = m ? 12742 * Math.asin(Math.sqrt(Math.sin(r(m[1] - d.lat) / 2) ** 2 + Math.cos(r(d.lat)) * Math.cos(r(m[1])) * Math.sin(r(m[2] - d.lng) / 2) ** 2)) : null;
    el.hidden = false;
    el.innerHTML = `<h3>🛵 ${t('coming')}</h3><iframe title="map" loading="lazy" style="width:100%;height:260px;border:0;border-radius:14px" src="https://www.openstreetmap.org/export/embed.html?bbox=${d.lng - .008},${d.lat - .006},${d.lng + .008},${d.lat + .006}&amp;layer=mapnik&amp;marker=${d.lat},${d.lng}"></iframe>
      <p>${km === null ? '' : `${t('away')}: ${km.toFixed(1)} ${t('km')} · `}${d.ago < 90 ? t('justnow') : `${Math.round(d.ago / 60)} ${t('minago')}`}</p>
      <a class="btn full" href="https://maps.google.com/?q=${d.lat},${d.lng}" target="_blank" rel="noopener">🗺 Google Maps</a>`;
  } else if (d && !d.error) el.hidden = true;
  liveTimer = setTimeout(() => follow(who), 15000);
}
async function load(draw = true) { S = await api('/api/shop'); if (draw) render(); }
addEventListener('hashchange', () => { render(); scrollTo(0,0); });
load().catch(() => CONFIG.url.includes('YOUR-') ? $('#view').textContent = '⚠ docs/config.js ውስጥ የ Supabase URL እና ቁልፍ ያስገቡ' : offlineScreen(load));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
