/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:lyato-shop', ANCHORS = [["header.hd .bag", "before"]], NAME = 'лято', AT = [[".w", "Избери вкус", "Your flavour"]];
const D = {
"Основно меню":"Main menu",
"Меню":"Menu",
"Вкусове":"Flavours",
"Затвори количката":"Close the cart",
"Затвори менюто":"Close the menu",
"Към съдържанието":"Skip to content",
"Количка":"Cart",
"6 кена":"6 cans",
"12 кена":"12 cans",
"Добави":"Add",
"Колко струва доставката?":"How much is delivery?",
"Кога пристига?":"When does it arrive?",
"Доставка и връщане":"Delivery and returns",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Плащане":"Payment",
"Плащаш на куриера при получаване, в брой или с карта. Онлайн плащане няма.":"You pay the courier on delivery, in cash or by card. There is no online payment.",
"Връщане":"Returns",
"Завърши поръчката си.":"Complete your order.",
"Поръчка":"Order",
"Това е демонстрация. Нищо не се изпраща и не се плаща, а данните остават само в тази страница.":"This is a demo. Nothing is sent and nothing is paid, and your details stay on this page only.",
"За кого е":"Who is it for",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"Куриерът звъни на него.":"The courier will call this number.",
"Къде да пристигне":"Where should it go",
"До офис на куриер":"To a courier office",
"До адрес":"To an address",
"Град или село":"Town or village",
"Офис на куриера":"Courier office",
"Бележка към поръчката (по желание)":"Note for the order (optional)",
"Твоята поръчка":"Your order",
"Поръчай":"Place order",
"· {} бр.":"· {} pcs",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Провери номера: 0888 123 456 или +359…":"Check the number: 0888 123 456 or +359…",
"Напиши телефон за куриера.":"Enter a phone number for the courier.",
"Напиши град или село.":"Enter a town or village.",
"Напиши улица и номер.":"Enter a street and number.",
"Напиши кой офис на куриера.":"Enter the courier office.",
"Улица, номер, вход, етаж":"Street, number, entrance, floor",
"Записваме…":"Saving…",
"Номер":"Number",
"Плащаш на куриера":"You pay the courier",
"Демонстрация: истинска поръчка няма и никой няма да ти звънне.":"This is a demo: there is no real order and nobody will call you.",
"{}, поръчката ти е записана.":"{}, your order is in.",
"Примерен проект на Elunex":"A sample project by Elunex",
"По-малко: {}":"Fewer: {}",
"Повече: {}":"More: {}",
"Махни":"Remove",
"Най-много {} в една поръчка":"{} at most in one order",
"Кутия":"Box",
"Три":"Three",
"Напълни вместо мен":"Fill it for me",
"Добави в количката":"Add to cart",
"Преди":"Before",
"Как се плаща?":"How do I pay?",
"При доставка, на куриера: в брой или с карта.":"On delivery, to the courier: in cash or by card.",
"Лични данни":"Personal details",
"Какво има вътре":"What’s inside",
"Другите два":"The other two",
"безплатно":"free",
"кен":"can",
"кена":"cans",
"Вишна, кайсия и грозде с газирана вода и нищо излишно. Сглоби си кутия от шест кена.":"Cherry, apricot and grape with sparkling water and nothing extra. Build your own box of six cans.",
"Лято: газиран плод в кен":"Lyato: sparkling fruit in a can",
"Лято, начало":"Lyato, home",
"Вкусовете":"The flavours",
"Избери вкус":"Choose a flavour",
"Вишна":"Cherry",
"Кайсия":"Apricot",
"Грозде":"Grape",
"Спри смяната на вкусовете":"Stop the flavours changing",
"Запотен кен Лято Вишна отблизо":"A frosted can of Lyato Cherry up close",
"г":"g",
"Един кен по-малко":"One can fewer",
"Още един кен":"One more can",
"Магазин":"Shop",
"Лято":"Lyato",
"Начало":"Home",
"Състав":"What’s in it",
"За нас":"About us",
"Накисело,":"A little sour,",
"но сладко.":"but sweet.",
"Истински сок от вишни, ситни мехурчета":"Real cherry juice, tiny bubbles",
"и нищо, което да не можеш да произнесеш.":"and nothing you can’t pronounce.",
"Вземи 6 кена":"Get 6 cans",
"Узряла":"Ripened",
"на юг.":"in the south.",
"Кайсии, брани в последния момент.":"Apricots picked at the last moment.",
"Меки, медени и леко пенливи.":"Soft, honeyed and lightly fizzy.",
"Цял грозд":"A whole bunch",
"в кен.":"in a can.",
"Бяло грозде и студена газирана вода.":"White grapes and cold sparkling water.",
"Толкова е просто.":"It’s that simple.",
"Вишна · 330 мл":"Cherry · 330 ml",
"съставки.":"ingredients.",
"Нищо за криене.":"Nothing to hide.",
"Плод, газирана вода и щипка лимон.":"Fruit, sparkling water and a squeeze of lemon.",
"Това е целият етикет.":"That’s the whole label.",
"Плодов сок":"Fruit juice",
"Добавена захар":"Added sugar",
"0 г":"0 g",
"Калории в кен":"Calories per can",
"Сглоби си":"Build",
"кутията.":"your box.",
"Твоята кутия":"Your box",
"Поръчай кутията":"Order the box",
"Тръпчива отначало, сладка накрая.":"Tart at first, sweet at the end.",
"Виж вкуса":"See the flavour",
"Опаковка":"Pack size",
"24 кена":"24 cans",
"6,01 € за литър":"€6.01 per litre",
"Мека и медена, с фини мехурчета.":"Soft and honeyed, with fine bubbles.",
"Хрупкава и лека като първия грозд.":"Crisp and light as the first grapes.",
"да отвориш":"you open it",
"Поръчаш ли до 14:00 в работен ден, тръгва същия ден. Обикновено е при теб на следващия.":"If you order by 14:00 on a working day, it leaves the same day. It usually reaches you the next day.",
"2,90 € до офис на куриер и 3,90 € до адрес. Над 35 € е безплатна.":"€2.90 to a courier office and €3.90 to an address. Free over €35.",
"Пристигна смачкан кен. Сега какво?":"A can arrived dented. What now?",
"Прати ни снимка до 7 дни и ще изпратим нов. Смачкания не го връщай.":"Send us a photo within 7 days and we’ll send a new one. Don’t return the dented one.",
"Колко издържат?":"How long do they keep?",
"До 12 месеца на сухо и хладно. Отворен кен изпий същия ден, ако изобщо стигне дотогава.":"Up to 12 months in a cool, dry place. Drink an open can the same day, if it lasts that long.",
"До следващия":"Until the next",
"горещ ден.":"hot day.",
"Лято е измислена марка. Направихме я, за да покажем какъв магазин може да има една малка марка за напитки.":"Lyato is a made-up brand. We created it to show what kind of shop a small drinks brand can have.",
"© 2026 Лято":"© 2026 Lyato",
"Междинна сума":"Subtotal",
"Доставката се избира в следващата стъпка.":"You choose the delivery in the next step.",
"Срокове, цени за доставка и връщане.":"Delivery times, prices and returns.",
"Доставка и връщане: Лято":"Delivery and returns: Lyato",
"и връщане":"and returns",
"Лято е демонстрационен магазин на Elunex. Условията са примерни.":"Lyato is a demo shop by Elunex. The terms are examples.",
"Поръчките до 14:00 в работен ден тръгват същия ден. До офис на куриер е 2,90 €, до адрес е 3,90 €. Над 35 € е безплатна.":"Orders placed by 14:00 on a working day leave the same day. A courier office costs €2.90, an address costs €3.90. Free over €35.",
"Имаш 14 дни да върнеш неотворена кутия, без да обясняваш защо. Връщаме цената до 14 дни, след като я получим. Куриерът за връщане е за твоя сметка.":"You have 14 days to return an unopened box without giving a reason. We refund the price within 14 days of receiving it. You pay the return courier.",
"Смачкан или изтекъл кен":"Dented or leaking can",
"Прати снимка до 7 дни след получаването и ще изпратим нов.":"Send a photo within 7 days of delivery and we’ll send a new one.",
"Този магазин е демонстрация и не изпраща данни никъде. В браузъра ти се пази само съдържанието на количката.":"This shop is a demo and sends no data anywhere. Your browser only keeps what’s in your cart.",
"Примерен проект на Elunex. Марката и цените са измислени.":"A sample project by Elunex. The brand and the prices are made up.",
"Цял грозд в кен. Хрупкава и лека като първия грозд. Кутия от 6, 12 или 24 кена.":"A whole bunch in a can. Crisp and light as the first grapes. Boxes of 6, 12 or 24 cans.",
"Грозде: Лято":"Grape: Lyato",
"Брой кутии":"Number of boxes",
"Една кутия по-малко":"One box fewer",
"Още една кутия":"One box more",
"Цял грозд в кен. Бяло грозде и студена газирана вода. Толкова е просто.":"A whole bunch in a can. White grapes and cold sparkling water. It’s that simple.",
"в количката":"to the cart",
"Над 35 € доставката е безплатна.":"Delivery is free over €35.",
"Газирана вода, сок от бяло грозде (40 %), лимонов сок.":"Sparkling water, white grape juice (40%), lemon juice.",
"Най-леката от трите. За дълга маса, за солено сирене и за хора, които не обичат много сладко.":"The lightest of the three. For a long table, for salty cheese and for people who don’t like things too sweet.",
"Пази на сухо и хладно. Обърни кена веднъж преди отваряне: утайката е плод.":"Keep in a cool, dry place. Turn the can over once before opening: the sediment is fruit.",
"Хранителни стойности за 100 мл":"Nutrition per 100 ml",
"Енергия":"Energy",
"Мазнини":"Fat",
"Въглехидрати":"Carbohydrate",
"3,4 г":"3.4 g",
"от които захари":"of which sugars",
"3,2 г":"3.2 g",
"Белтъци":"Protein",
"0,1 г":"0.1 g",
"Сол":"Salt",
"0,01 г":"0.01 g",
"Или смеси трите в една кутия":"Or mix all three in one box",
"Узряла на юг. Мека и медена, с фини мехурчета. Кутия от 6, 12 или 24 кена.":"Ripened in the south. Soft and honeyed, with fine bubbles. Boxes of 6, 12 or 24 cans.",
"Кайсия: Лято":"Apricot: Lyato",
"Узряла на юг. Кайсии, брани в последния момент. Меки, медени и леко пенливи.":"Ripened in the south. Apricots picked at the last moment. Soft, honeyed and lightly fizzy.",
"Газирана вода, сок от кайсии (40 %), лимонов сок.":"Sparkling water, apricot juice (40%), lemon juice.",
"Най-меката от трите. Налей я над много лед и остави чашата на сянка. Няма да стои дълго.":"The softest of the three. Pour it over plenty of ice and leave the glass in the shade. It won’t be there long.",
"Поръчка: Лято":"Order: Lyato",
"Продукти":"Products",
"С ДДС. Плащаш при доставка.":"VAT included. You pay on delivery.",
"Накисело, но сладко. Тръпчива отначало, сладка накрая. Кутия от 6, 12 или 24 кена.":"A little sour, but sweet. Tart at first, sweet at the end. Boxes of 6, 12 or 24 cans.",
"Вишна: Лято":"Cherry: Lyato",
"Накисело, но сладко. Истински сок от вишни, ситни мехурчета и нищо, което да не можеш да произнесеш.":"A little sour, but sweet. Real cherry juice, tiny bubbles and nothing you can’t pronounce.",
"Газирана вода, сок от вишни (40 %), лимонов сок.":"Sparkling water, cherry juice (40%), lemon juice.",
"Пий я силно изстудена. Върви с шоколад, с пица и с всеки следобед, в който не ти се работи.":"Drink it ice cold. It goes with chocolate, with pizza and with any afternoon when you don’t feel like working.",
"Още е празно.":"Still empty.",
"Избери вкус или сглоби кутия.":"Choose a flavour or build a box.",
"Сглоби кутия {}":"Build a box {}",
"ЛТ-{}":"LT-{}",
"Слагай лед.":"Get the ice.",
"Към началото {}":"Back to the start {}",
"{} · 330 мл":"{} · 330 ml",
"Пусни смяната на вкусовете":"Start the flavours changing",
"Махни {} от място {}":"Remove {} from slot {}",
"Празно място {}":"Empty slot {}",
"Избери още {}":"Choose {} more",
"Изпразни кутията":"Empty the box",
"{} по 330 мл":"{}, 330 ml each",
"{} за литър":"{} per litre",
"Количка, {}":"Cart, {}",
"1 артикул":"1 item",
"{} артикула":"{} items",
"Още {} до безплатна доставка":"{} more for free delivery",
"Доставката е безплатна":"Delivery is free",
"Тук още е сухо.":"Still dry in here.",
"Избери вкус или сглоби кутия от шест.":"Choose a flavour or build a box of six.",
"Сглоби кутия":"Build a box",
"Добавено в количката.":"Added to the cart.",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Избери още {} кена":"Choose {} more cans",
"Избери още {} кен":"Choose {} more can",
"Избери още 1 кен":"Choose 1 more can",
", поръчката ти е записана.":", your order is in.",
"По-малко:":"Fewer:",
"Повече:":"More:",
"Към началото":"Back to the start",
"Празно място":"Empty slot",
"за литър":"per litre",
"Количка,":"Cart,",
"артикула":"items"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
:root button.lang-sw.lang-sw{margin-right:8px}@media (max-width:374px){:root button.lang-sw.lang-sw{margin-inline:-4px 0}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
