/* Plan a day: pick a trip and watch the day hour by hour. Each stop plays its own real clip. */
window.FEATURE = (() => {
 const D = {
  turtle: [['Turtle morning', 'صباح السلاحف'], [['08:30', 'van', ['Pick-up at your hotel', 'نأخذك من فندقك']], ['09:15', 'snorkel', ['Mask on, first swim', 'أول سباحة بالنظارة']], ['10:00', 'turtle', ['Green turtles in the sea grass', 'سلاحف خضراء بين الأعشاب']], ['11:30', 'reef', ['The house reef', 'الشعاب القريبة']], ['13:00', 'van', ['Back for lunch', 'العودة للغداء']]]],
  dolphin: [['Dolphin boat', 'قارب الدلافين'], [['07:15', 'van', ['Pick-up at your hotel', 'نأخذك من فندقك']], ['08:00', 'boat', ['Boat leaves the marina', 'القارب يغادر المارينا']], ['10:00', 'dolphins', ['Looking for the pod', 'البحث عن الدلافين']], ['12:30', 'snorkel', ['Lunch, then a second reef', 'غداء ثم شعاب ثانية']], ['16:00', 'boat', ['Back in port', 'العودة للميناء']]]],
  desert: [['Desert sunset', 'غروب الصحراء'], [['14:45', 'van', ['Pick-up at your hotel', 'نأخذك من فندقك']], ['15:30', 'quad', ['Quads into the wadi', 'الدراجات في الوادي']], ['17:00', 'camels', ['Camels at golden hour', 'الجمال وقت الذهب']], ['18:00', 'sinai', ['Tea and dinner under the hills', 'شاي وعشاء تحت الجبال']], ['20:30', 'van', ['Home, a bit dusty', 'العودة مع قليل من الغبار']]]],
  luxor: [['Luxor day', 'يوم الأقصر'], [['04:30', 'van', ['Early start, sleep on the way', 'انطلاق مبكر، ونم في الطريق']], ['09:00', 'temple', ['Hatshepsut temple, west bank', 'معبد حتشبسوت، البر الغربي']], ['13:00', 'camels', ['Lunch, then Karnak', 'الغداء ثم الكرنك']], ['20:30', 'van', ['Back in Port Ghalib', 'العودة إلى بورت غالب']]]]
 };
 let stop = 0, tm;
 const play = k => {
  const s = D[k.st.trip][1][stop], box = k.$('#ctV'), van = s[1] === 'van';
  box.innerHTML = (van ? `<img src="media/g${stop ? 0 : 1}.jpg" alt="">` : `<video muted loop playsinline autoplay poster="media/v/${s[1]}.jpg" src="media/v/${s[1]}.mp4"></video>`) + `<div class="k-cap"><b>${k.tx(s[2])}</b><span class="ct-t" dir="ltr">${s[0]}</span></div>`;
  k.$$('#ctL button').forEach((b, i) => { b.classList.toggle('on', i === stop); b.classList.toggle('was', i < stop); });
 };
 return KIT.feat({
  st: { trip: 'dolphin', guests: 2 },
  head: [['Plan a day', 'خطط يومك'], ['See your day <em>before you book it.</em>', 'شاهد يومك <em>قبل أن تحجزه.</em>'], ['Choose a trip and walk through it hour by hour. Times are a guide, we confirm yours.', 'اختر رحلة وتنقل بين ساعاتها. المواعيد تقريبية ونؤكدها معك.']],
  html: k => `${k.seg('trip', Object.entries(D).map(([a, b]) => [a, b[0]]))}<div class="ct-g"><div class="k-st ct-v" id="ctV"></div><ol class="ct-l" id="ctL"></ol><div class="k-card"><div class="k-row"><span>${k.tx(['People', 'الأشخاص'])}</span>${k.num('guests', 1, 14)}</div><label><span>${k.tx(['Hotel', 'الفندق'])}</span><input id="ctH"></label>${k.form({ day: ['Trip day', 'يوم الرحلة'], def: 2, btn: ['Hold these seats', 'احجز هذه المقاعد'] })}</div></div>`,
  draw: (k, key) => { if (key === 'guests') return; stop = 0; k.$('#ctL').innerHTML = D[k.st.trip][1].map((s, i) => `<li><button type="button" data-stop="${i}"><b dir="ltr">${s[0]}</b><span>${k.tx(s[2])}</span></button></li>`).join(''); play(k); },
  bind: k => { k.$('#ctL').onclick = e => { const b = e.target.closest('[data-stop]'); if (b) { stop = +b.dataset.stop; clearInterval(tm); play(k); } }; clearInterval(tm); tm = setInterval(() => { const r = k.$('#ctV')?.getBoundingClientRect(); if (r && r.top < innerHeight * .8 && r.bottom > 100) { stop = (stop + 1) % 5; play(k); } }, 5200); },
  rec: k => ({ services: [k.st.trip], guests: k.st.guests, hotel: k.$('#ctH').value.trim(), pickup: D[k.st.trip][1][0][0] }),
  msg: k => k.tx([`${D[k.st.trip][0][0]}, ${k.st.guests} people, hotel: ${k.$('#ctH').value}`, `${D[k.st.trip][0][1]}، عدد ${k.st.guests}، الفندق: ${k.$('#ctH').value}`])
 });
})();
