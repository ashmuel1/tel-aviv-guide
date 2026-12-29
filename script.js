"use strict";

/* ========== המקומות ========== */
const PLACES = [
  { id: "port", name: "נמל תל אביב", en: "Tel Aviv Port", short: "הנמל", category: "food", lat: 32.0965, lng: 34.7733, kids: true,
    description: "מתחם על שפת הים עם מסעדות, בתי קפה, חנויות וטיילת עץ רחבה." },
  { id: "sarona", name: "שרונה מרקט", en: "Sarona Market", short: "שרונה", category: "food", lat: 32.0715, lng: 34.7868, kids: true,
    description: "שוק אוכל מקורה וממוזג, עם הרבה דוכנים ומסעדות במקום אחד." },
  { id: "carmel", name: "שוק הכרמל", en: "Carmel Market", short: "שוק הכרמל", category: "food", lat: 32.0687, lng: 34.7690, kids: false,
    description: "שוק פתוח, צבעוני וצפוף, עם אוכל רחוב, פירות, ירקות ותבלינים." },
  { id: "levinsky", name: "שוק לוינסקי", en: "Levinsky Market", short: "לוינסקי", category: "food", lat: 32.0602, lng: 34.7726, kids: false,
    description: "רחובות של חנויות תבלינים, פיצוחים ומעדניות, לצד בתי קפה קטנים." },
  { id: "metzitzim", name: "חוף מציצים", en: "Metzitzim Beach", short: "מציצים", category: "beach", lat: 32.0936, lng: 34.7710, kids: true,
    description: "חוף משפחתי ורגוע יחסית בצפון העיר, קרוב לנמל." },
  { id: "gordon", name: "חוף גורדון", en: "Gordon Beach", short: "גורדון", category: "beach", lat: 32.0828, lng: 34.7675, kids: true,
    description: "חוף מרכזי ורחב עם מגרשי כדורעף, קרוב לבריכת גורדון." },
  { id: "frishman", name: "חוף פרישמן", en: "Frishman Beach", short: "פרישמן", category: "beach", lat: 32.0803, lng: 34.7669, kids: true,
    description: "חוף תוסס במרכז הטיילת, במרחק הליכה קצר מרחוב דיזנגוף." },
  { id: "jerusalem", name: "חוף ירושלים", en: "Jerusalem Beach", short: "ירושלים", category: "beach", lat: 32.0739, lng: 34.7642, kids: true,
    description: "חוף עירוני ליד רחוב אלנבי, נוח לשלב עם ביקור בשוק הכרמל." },
  { id: "art-museum", name: "מוזיאון תל אביב לאמנות", en: "Tel Aviv Museum of Art", short: "מוזיאון תל אביב", category: "culture", lat: 32.0773, lng: 34.7869, kids: true,
    description: "אמנות ישראלית ובינלאומית, מודרנית ועכשווית, בחללים ממוזגים." },
  { id: "habima", name: "תיאטרון הבימה", en: "Habima Theatre", short: "הבימה", category: "culture", lat: 32.0725, lng: 34.7793, kids: false,
    description: "התיאטרון הלאומי של ישראל, בכיכר הבימה שבקצה שדרות רוטשילד." },
  { id: "eretz-israel", name: "מוזיאון ארץ ישראל", en: "Eretz Israel Museum", short: "ארץ ישראל", category: "culture", lat: 32.1028, lng: 34.7956, kids: true,
    description: "ארכאולוגיה, היסטוריה ותרבות הארץ, עם ביתנים ושטח פתוח." },
  { id: "clock-tower", name: "מגדל השעון ביפו", en: "Jaffa Clock Tower", short: "מגדל השעון", category: "culture", lat: 32.0556, lng: 34.7566, kids: true,
    description: "מגדל היסטורי מתחילת המאה ה-20, בכניסה ליפו העתיקה." },

  // שופינג: kind הוא street (חנויות רחוב) או mall (קניון), sells הוא מה אפשר למצוא שם (לפי GOODS למטה),
  // ו-color הוא הצבע של המקום בטאב "שופינג", ברשימה ובמפה
  { id: "dizengoff-center", color: "#1d4ea8", name: "דיזנגוף סנטר", en: "Dizengoff Center", short: "דיזנגוף סנטר", category: "shopping", kind: "mall", lat: 32.0752, lng: 34.7746, kids: true,
    sells: ["fashion", "shoes", "books", "games", "toys", "beauty", "electronics", "gifts"],
    description: "קניון ותיק במרכז העיר, עם רשתות לצד חנויות קטנות ומיוחדות." },
  { id: "azrieli", color: "#b85000", name: "קניון עזריאלי", en: "Azrieli Mall", short: "עזריאלי", category: "shopping", kind: "mall", lat: 32.0747, lng: 34.7918, kids: true,
    sells: ["fashion", "shoes", "sport", "jewelry", "beauty", "electronics", "toys", "books", "home"],
    description: "קניון גדול וממוזג מתחת למגדלי עזריאלי, ליד תחנת הרכבת השלום." },
  { id: "tlv-mall", color: "#c2185b", name: "קניון TLV", en: "TLV Fashion Mall", short: "קניון TLV", category: "shopping", kind: "mall", lat: 32.0686, lng: 34.7841, kids: true,
    sells: ["fashion", "designers", "shoes", "sport", "beauty"],
    description: "קניון שמתמקד באופנה, קרוב לשרונה." },
  { id: "ramat-aviv", color: "#2e7d32", name: "קניון רמת אביב", en: "Ramat Aviv Mall", short: "רמת אביב", category: "shopping", kind: "mall", lat: 32.1122, lng: 34.7958, kids: true,
    sells: ["fashion", "luxury", "shoes", "jewelry", "beauty", "toys"],
    description: "קניון בצפון העיר, עם מותגי אופנה ויוקרה." },
  { id: "sheinkin", color: "#7a3390", name: "רחוב שינקין", en: "Sheinkin Street", short: "שינקין", category: "shopping", kind: "street", lat: 32.0691, lng: 34.7733, kids: false,
    sells: ["fashion", "shoes", "jewelry", "gifts"],
    description: "רחוב צעיר עם חנויות בגדים, אקססוריז ובתי קפה." },
  { id: "dizengoff-street", color: "#a81c1c", name: "רחוב דיזנגוף", en: "Dizengoff Street", short: "דיזנגוף", category: "shopping", kind: "street", lat: 32.0863, lng: 34.7750, kids: false,
    sells: ["fashion", "designers", "bridal", "shoes", "jewelry"],
    description: "החלק הצפוני של הרחוב, עם בוטיקים, מעצבים ישראלים ושמלות כלה." },
  { id: "nahalat-binyamin", color: "#0f7a72", name: "נחלת בנימין", en: "Nahalat Binyamin", short: "נחלת בנימין", category: "shopping", kind: "street", lat: 32.0683, lng: 34.7700, kids: true,
    sells: ["fabrics", "crafts", "gifts", "jewelry", "fashion"],
    description: "מדרחוב עם חנויות בדים, ופעמיים בשבוע גם יריד של אמנים ויוצרים." },
  { id: "flea-market", color: "#6d4c2f", name: "שוק הפשפשים", en: "Jaffa Flea Market", short: "שוק הפשפשים", category: "shopping", kind: "street", lat: 32.0536, lng: 34.7563, kids: false,
    sells: ["vintage", "furniture", "home", "jewelry", "gifts", "designers"],
    description: "סמטאות ביפו עם יד שנייה, עתיקות ורהיטים, לצד בוטיקים ומסעדות." },
  { id: "kikar-hamedina", color: "#455a64", name: "כיכר המדינה", en: "Kikar HaMedina", short: "כיכר המדינה", category: "shopping", kind: "street", lat: 32.0869, lng: 34.7898, kids: false,
    sells: ["luxury", "fashion", "designers", "shoes", "jewelry"],
    description: "חנויות יוקרה סביב הכיכר. באזור יש עבודות בנייה, אז כדאי לבדוק מראש מה פתוח." },
  { id: "herzl-street", color: "#6b6b00", name: "רחוב הרצל", en: "Herzl Street", short: "הרצל", category: "shopping", kind: "street", lat: 32.0573, lng: 34.7707, kids: false,
    sells: ["furniture", "home"],
    description: "החלק הדרומי של הרחוב, עם חנויות רהיטים ועיצוב הבית." }
];

/* מה אפשר לקנות. words הן מילים שאנשים מחפשים. חסרה מילה? מוסיפים אותה כאן. */
const GOODS = {
  fashion: { label: "בגדים", words: "בגדים בגד אופנה הלבשה חולצה מכנסיים ג'ינס שמלה חצאית מעיל סוודר טישרט" },
  designers: { label: "מעצבים", words: "מעצבים מעצב מעצבת עיצוב בוטיק" },
  luxury: { label: "מותגי יוקרה", words: "יוקרה יוקרתי מותגים מותג" },
  bridal: { label: "שמלות כלה וערב", words: "כלה כלות חתונה ערב שמלה חתן" },
  shoes: { label: "נעליים", words: "נעליים נעל סנדלים מגפיים כפכפים סניקרס עקבים" },
  sport: { label: "ספורט", words: "ספורט ריצה כושר אימון נעלי-ספורט" },
  jewelry: { label: "תכשיטים ואקססוריז", words: "תכשיטים תכשיט טבעת שרשרת עגילים צמיד שעון תיק תיקים ארנק חגורה כובע משקפיים אקססוריז אביזרים" },
  beauty: { label: "קוסמטיקה", words: "קוסמטיקה איפור בושם בשמים טיפוח קרם" },
  electronics: { label: "אלקטרוניקה", words: "אלקטרוניקה טלפון סלולרי מחשב אוזניות מטען גאדג'ט חשמל" },
  books: { label: "ספרים", words: "ספרים ספר קריאה מחברת" },
  toys: { label: "צעצועים", words: "צעצועים צעצוע לגו בובה ילדים תינוק" },
  games: { label: "קומיקס ומשחקים", words: "קומיקס אנימה מנגה משחקים משחק קלפים" },
  gifts: { label: "מתנות", words: "מתנות מתנה מזכרות מזכרת" },
  fabrics: { label: "בדים", words: "בדים בד תפירה כפתורים" },
  crafts: { label: "עבודות יד", words: "יוצרים אמנים אמנות קרמיקה עבודת-יד ציור" },
  vintage: { label: "יד שנייה ועתיקות", words: "וינטג' וינטאג' עתיקות עתיק יד-שנייה יד-שניה תקליטים אספנות" },
  furniture: { label: "רהיטים", words: "רהיטים רהיט ריהוט ספה שולחן כיסא מיטה ארון" },
  home: { label: "עיצוב הבית", words: "בית מטבח מנורה תאורה שטיח כלי-בית מצעים דקורציה" }
};
const goodsOf = (place) => (place.sells || []).map((key) => GOODS[key].label);

const CATEGORY_NAMES = { food: "אוכל", beach: "חופים", culture: "תרבות", shopping: "שופינג" };
const TEL_AVIV = { lat: 32.0785, lng: 34.7765 };

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/";
const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_BACKUP_MODEL = "gemini-3.5-flash-lite";
const MAX_HISTORY = 20; // כמה הודעות אחרונות נשלחות בכל שאלה

const $ = (id) => document.getElementById(id);

/* ========== המפתחות (נשמרים רק בדפדפן) ========== */
const STORAGE = { maps: "tlv-guide-maps-key", gemini: "tlv-guide-gemini-key" };

function readKey(name) {
  try {
    return localStorage.getItem(STORAGE[name]) || "";
  } catch {
    return ""; // הדפדפן חוסם שמירה
  }
}

function saveKeys(newKeys) {
  try {
    for (const name of Object.keys(STORAGE)) {
      if (newKeys[name]) localStorage.setItem(STORAGE[name], newKeys[name]);
      else localStorage.removeItem(STORAGE[name]);
    }
    return Object.keys(STORAGE).every((name) => readKey(name) === newKeys[name]);
  } catch {
    return false;
  }
}

const keys = { maps: readKey("maps"), gemini: readKey("gemini") };

/* ========== מסך הפתיחה ========== */
const setup = $("setup");
const keyInputs = { maps: $("mapsKey"), gemini: $("geminiKey") };
const keyErrors = { maps: $("mapsKeyError"), gemini: $("geminiKeyError") };

function setKeyError(name, message) {
  keyErrors[name].textContent = message;
  keyInputs[name].setAttribute("aria-invalid", String(Boolean(message)));
}

function openSetup() {
  if (setup.open) return; // כבר פתוח, לא מוחקים מה שהודבק
  for (const name of Object.keys(keyInputs)) {
    keyInputs[name].value = keys[name];
    setKeyError(name, "");
  }
  $("setupError").textContent = "";
  $("setupCancel").hidden = !keys.maps && !keys.gemini;
  setup.showModal();
}

function rejectKey(name, message) {
  openSetup();
  setKeyError(name, message);
  keyInputs[name].focus();
}

$("setupForm").addEventListener("submit", (event) => {
  event.preventDefault();
  // מנקים רווחים, שורות חדשות ותווים נסתרים שנדבקו בהעתקה
  const clean = (value) => value.replace(/[\s\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "");
  const newKeys = { maps: clean(keyInputs.maps.value), gemini: clean(keyInputs.gemini.value) };

  if (!newKeys.maps && !newKeys.gemini) {
    $("setupError").textContent = "צריך להדביק לפחות מפתח אחד.";
    return;
  }
  if (!saveKeys(newKeys)) {
    $("setupError").textContent = "הדפדפן לא מאפשר לשמור את המפתחות. כדאי לנסות בחלון רגיל ולא בחלון פרטי.";
    return;
  }
  location.reload(); // אי אפשר לטעון את המפה פעמיים באותו עמוד
});

$("changeKeys").addEventListener("click", openSetup);
$("setupCancel").addEventListener("click", () => setup.close());
setup.addEventListener("cancel", (event) => {
  if (!keys.maps && !keys.gemini) event.preventDefault();
});

/* ========== הרשימה והסינון ========== */
let currentFilter = "all";
let selectedId = null;
const listButtons = new Map();

function isVisible(place) {
  if (currentFilter === "all") return true;
  if (place.category !== currentFilter) return false;
  return currentFilter !== "shopping" || shopMatches.has(place.id);
}

// שם הצבע ב-style.css
const colorClass = (place) => (place.category === "shopping" ? "shopping-place" : place.category);

function buildList() {
  for (const place of PLACES) {
    const name = document.createElement("strong");
    name.textContent = place.name;
    const english = document.createElement("span");
    english.textContent = place.en;
    english.lang = "en";

    const button = document.createElement("button");
    button.type = "button";
    button.className = colorClass(place);
    if (place.color) button.style.setProperty("--own", place.color);
    button.append(name, english);
    if (place.sells) {
      const goods = document.createElement("span");
      goods.textContent = goodsOf(place).join(" · ");
      button.append(goods);
    }
    button.addEventListener("click", () => selectPlace(place));

    const item = document.createElement("li");
    item.append(button);
    $("placeList").append(item);
    listButtons.set(place.id, button);
  }
}

function setFilter(filter) {
  currentFilter = filter;
  for (const button of $("filters").children) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  $("shopping").hidden = filter !== "shopping";
  document.body.classList.toggle("shopping-tab", filter === "shopping");
  refreshPlaces();
}

// מציג ברשימה ובמפה רק את המקומות שמתאימים לסינון
function refreshPlaces() {
  for (const place of PLACES) {
    const visible = isVisible(place);
    listButtons.get(place.id).parentElement.hidden = !visible;
    const marker = markers.get(place.id);
    if (marker) marker.map = visible ? map : null;
    if (!visible && place.id === selectedId && infoWindow) infoWindow.close();
  }
}

$("filters").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) setFilter(button.dataset.filter);
});

function selectPlace(place) {
  selectedId = place.id;
  if (!isVisible(place)) {
    if (place.category === currentFilter) clearShopSearch();
    else setFilter("all");
  }

  for (const { id } of PLACES) {
    const selected = id === selectedId;
    listButtons.get(id).classList.toggle("selected", selected);
    listButtons.get(id).setAttribute("aria-pressed", String(selected));
    const marker = markers.get(id);
    if (marker) {
      marker.content.classList.toggle("selected", selected);
      marker.zIndex = selected ? 1000 : null;
    }
  }
  showOnMap(place);
}

/* ========== טאב השופינג ========== */
let shopKind = "all";
let shopMatches = new Set(PLACES.filter((place) => place.kind).map((place) => place.id));

const FILLER_WORDS = new Set(("אני אנחנו מחפש מחפשת מחפשים רוצה רוצים צריך צריכה לקנות קניות לקנייה איפה אפשר יש " +
  "חנות חנויות של עם לי לנו את זה משהו קצת טוב טובה טובים יפה יפים חדש חדשה חדשים בתל אביב או גם").split(" ").map(simplify));

// "נעליים", "נעלי" ו"נעל" הופכות לאותה צורה, כדי שהחיפוש ימצא את כולן
function simplify(word) {
  const letters = word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    .replace(/[ךםןףץ]/g, (letter) => "כמנפצ"["ךםןףץ".indexOf(letter)]);
  const short = letters.replace(/(יימ|ימ|יות|ות|ה|ת|י)$/, "");
  return short.length >= 3 ? short : letters; // מילים קצרות כמו "כלה" ו"כלי" לא מקצרים
}

const splitWords = (text) => text.split(/[\s,.?!\-־/]+/).filter((word) => simplify(word));

function wordsMatch(searched, known) {
  // גם עם ה, ל או ב בהתחלה: "לילדים", "הבית"
  const options = [searched];
  if (/^[הלב]/.test(searched) && searched.length >= 3) options.push(searched.slice(1));
  return options.map(simplify).some((option) => option === known || (option.length >= 3 && known.startsWith(option)));
}

const shopWords = new Map(PLACES.filter((place) => place.kind).map((place) => [
  place.id,
  splitWords([place.name, place.en, place.kind === "mall" ? "קניון קניונים" : "רחוב שוק", ...place.sells.flatMap((key) => [GOODS[key].label, GOODS[key].words])].join(" ")).map(simplify)
]));

function findShops(query, kind) {
  const shops = PLACES.filter((place) => place.kind && (kind === "all" || place.kind === kind));
  const allWords = splitWords(query);
  const words = allWords.filter((word) => !FILLER_WORDS.has(simplify(word)));
  if (!words.length) return query.trim() && !allWords.length ? [] : shops;
  const has = (place) => (word) => shopWords.get(place.id).some((known) => wordsMatch(word, known));
  const all = shops.filter((place) => words.every(has(place)));
  return all.length ? all : shops.filter((place) => words.some(has(place)));
}

function updateShopSearch() {
  const query = $("shopSearch").value.trim();
  const found = findShops(query, shopKind);
  shopMatches = new Set(found.map((place) => place.id));
  for (const button of $("shopKinds").children) {
    button.setAttribute("aria-pressed", String(button.dataset.kind === shopKind));
  }

  if (!found.length) $("shopStatus").textContent = "לא מצאנו מקום מתאים ברשימה. נסו מילה אחרת.";
  else if (query) $("shopStatus").textContent = found.length === 1 ? "נמצא מקום אחד" : `נמצאו ${found.length} מקומות`;
  else $("shopStatus").textContent = "";

  $("shopAsk").hidden = !query || !keys.gemini;
  $("shopAsk").textContent = `לשאול את המדריך על "${query}"`;
  refreshPlaces();
}

function clearShopSearch() {
  $("shopSearch").value = "";
  shopKind = "all";
  updateShopSearch();
}

$("shopSearch").addEventListener("input", updateShopSearch);
$("shopKinds").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  shopKind = button.dataset.kind;
  updateShopSearch();
});
$("shopAsk").addEventListener("click", () => {
  const where = { all: "", street: " בחנויות רחוב", mall: " בקניון" }[shopKind];
  $("question").value = `אני רוצה לקנות${where}: ${$("shopSearch").value.trim()}. לאן כדאי ללכת?`;
  $("askForm").requestSubmit();
  $("answerBox").scrollIntoView({ block: "nearest" });
});

/* ========== המפה ========== */
let map = null;
let infoWindow = null;
const markers = new Map();

function showMapNotice(message) {
  $("mapNotice").textContent = message;
  $("mapNotice").hidden = false;
}

function loadMap() {
  if (!keys.maps) {
    showMapNotice("חסר מפתח למפה. לוחצים על \"החלפת מפתחות\" ומדביקים אותו.");
    return;
  }
  const params = new URLSearchParams({
    key: keys.maps, v: "weekly", libraries: "marker", language: "he", region: "IL",
    loading: "async", callback: "initMap"
  });
  const script = document.createElement("script");
  script.src = "https://maps.googleapis.com/maps/api/js?" + params;
  script.async = true;
  script.onerror = () => showMapNotice("המפה לא נטענה. בודקים שיש אינטרנט ומרעננים את העמוד.");
  document.head.append(script);
}

// Google קוראת לפונקציה הזו כשהמפה מוכנה
window.initMap = function () {
  map = new google.maps.Map($("map"), {
    center: TEL_AVIV,
    zoom: 13,
    mapId: "DEMO_MAP_ID",
    mapTypeControl: false,
    streetViewControl: false
  });
  infoWindow = new google.maps.InfoWindow();

  for (const place of PLACES) {
    const sign = document.createElement("div");
    sign.className = "marker " + colorClass(place);
    if (place.color) sign.style.setProperty("--own", place.color);
    sign.textContent = place.short;

    const marker = new google.maps.marker.AdvancedMarkerElement({
      map: isVisible(place) ? map : null,
      position: { lat: place.lat, lng: place.lng },
      title: place.name,
      content: sign,
      gmpClickable: true
    });
    marker.addEventListener("gmp-click", () => {
      selectPlace(place);
      listButtons.get(place.id).scrollIntoView({ block: "nearest" });
    });
    markers.set(place.id, marker);
  }

  // אם כבר נבחר מקום לפני שהמפה נטענה
  const selected = PLACES.find((place) => place.id === selectedId);
  if (selected) selectPlace(selected);
};

// Google קוראת לפונקציה הזו כשהמפתח של המפה נדחה
window.gm_authFailure = function () {
  showMapNotice("המפתח למפה נדחה. לוחצים על \"החלפת מפתחות\" ומדביקים אותו מחדש.");
  rejectKey("maps", "המפתח למפה נדחה. מעתיקים אותו מחדש ומדביקים. אם הוא עבד קודם היום, אולי נגמרה המכסה היומית ומחכים למחר.");
};

function showOnMap(place) {
  if (!map) return;
  const title = document.createElement("div");
  title.className = "info-title";
  title.textContent = place.name;

  const description = document.createElement("p");
  description.textContent = place.description;
  const kids = document.createElement("strong");
  kids.textContent = place.kids ? "מתאים לילדים" : "פחות מתאים לילדים";
  const content = document.createElement("div");
  content.className = "info";
  content.append(description);
  if (place.sells) {
    const goods = document.createElement("p");
    goods.textContent = "מה יש: " + goodsOf(place).join(", ");
    content.append(goods);
  }
  content.append(kids);

  map.setZoom(15);
  map.panTo({ lat: place.lat, lng: place.lng });
  infoWindow.setOptions({ headerContent: title, content });
  infoWindow.open({ map, anchor: markers.get(place.id) });
}

/* ========== הצ'אט עם Gemini ========== */
let chatHistory = [];

const INSTRUCTIONS = `אתה מדריך טיולים בתל אביב. ענה על השאלה האחרונה של המשתמש, בהתחשב בשיחה עד עכשיו.
בחר בדיוק מקום אחד מהרשימה, המתאים ביותר לשאלה. אל תמליץ על מקומות שלא ברשימה.
אם השאלה לא קשורה לטיול, אמור זאת בקצרה והצע מקום אחד מהרשימה.
אל תמציא שעות פתיחה, מחירים או מזג אוויר נוכחי.
בשאלות על קניות בחר מקום מקטגוריית שופינג לפי מה שנמכר בו (sells) ולפי סוג המקום (kind) אם המשתמש ביקש, ואל תמציא שמות של חנויות.
החזר רק JSON, בלי שום טקסט נוסף, במבנה: {"placeId": "ה-id של המקום מהרשימה", "answer": "תשובה בעברית, עד שני משפטים קצרים"}
רשימת המקומות:
${JSON.stringify(PLACES.map((place) => ({
  id: place.id, name: place.name, category: CATEGORY_NAMES[place.category],
  description: place.description, suitableForKids: place.kids,
  kind: place.kind && (place.kind === "mall" ? "קניון" : "חנויות רחוב"),
  sells: place.sells && goodsOf(place)
})))}`;

// שגיאה עם סוג, כדי לדעת איזו הודעה להציג
class ChatError extends Error {
  constructor(type) {
    super(type);
    this.type = type;
  }
}

const CHAT_MESSAGES = {
  key: "המפתח לצ'אט נדחה. לוחצים על \"החלפת מפתחות\" ומדביקים אותו מחדש.",
  busy: "המדריך עמוס כרגע, או שנגמרה המכסה. מחכים רגע ושואלים שוב.",
  offline: "אין חיבור לאינטרנט. בודקים את החיבור ושואלים שוב.",
  badAnswer: "המדריך לא הצליח לבחור מקום הפעם. נסו לשאול שוב, אולי במילים אחרות.",
  other: "משהו השתבש אצל המדריך. מחכים רגע ושואלים שוב."
};

async function callModel(model, contents) {
  // מפתח תקין מכיל רק תווים באנגלית. אחרת הדפדפן לא יצליח לשלוח אותו.
  if (!/^[\x21-\x7E]+$/.test(keys.gemini)) throw new ChatError("key");

  let response, body;
  try {
    response = await fetch(GEMINI_URL + model + ":generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": keys.gemini },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: INSTRUCTIONS }] },
        contents,
        generationConfig: { responseMimeType: "application/json" }
      })
    });
    body = await response.text();
  } catch {
    throw new ChatError("offline");
  }

  const { status } = response;
  if (status === 401 || status === 403 || (status === 400 && body.includes("API_KEY_INVALID"))) throw new ChatError("key");
  if (status === 429 || status === 503) throw new ChatError("busy");
  if (!response.ok) {
    console.error("Gemini", status, body);
    throw new ChatError("other");
  }

  try {
    const parts = JSON.parse(body).candidates[0].content.parts;
    return parts.filter((part) => part.text && !part.thought).map((part) => part.text).join("");
  } catch {
    throw new ChatError("badAnswer");
  }
}

// מוצא את ה-JSON גם אם יש טקסט לפניו או אחריו, ומוודא שהמקום ברשימה
function parseAnswer(text) {
  for (let start = text.indexOf("{"); start !== -1; start = text.indexOf("{", start + 1)) {
    for (let end = text.lastIndexOf("}"); end > start; end = text.lastIndexOf("}", end - 1)) {
      let data;
      try {
        data = JSON.parse(text.slice(start, end + 1));
      } catch {
        continue;
      }
      const place = PLACES.find((item) => item.id === data.placeId);
      if (place && typeof data.answer === "string" && data.answer.trim()) {
        return { place, answer: data.answer.trim() };
      }
    }
  }
  throw new ChatError("badAnswer");
}

async function askGuide(question) {
  const userMessage = { role: "user", parts: [{ text: question }] };
  const contents = [...chatHistory, userMessage];

  let text;
  try {
    text = await callModel(GEMINI_MODEL, contents);
  } catch (error) {
    if (error.type !== "busy") throw error;
    text = await callModel(GEMINI_BACKUP_MODEL, contents);
  }

  const result = parseAnswer(text);
  const reply = JSON.stringify({ placeId: result.place.id, answer: result.answer });
  chatHistory = [...contents, { role: "model", parts: [{ text: reply }] }].slice(-MAX_HISTORY);
  return result;
}

function showAnswer(question, text) {
  $("answerQuestion").textContent = question;
  $("answerText").textContent = text;
  $("answerBox").hidden = false;
}

$("askForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = $("question");
  const button = $("askButton");
  const question = input.value.trim();
  if (button.disabled) return;
  if (!question) {
    input.focus();
    return;
  }

  button.disabled = $("shopAsk").disabled = true;
  showAnswer(question, "המדריך חושב...");
  try {
    const { place, answer } = await askGuide(question);
    showAnswer(question, answer);
    input.value = "";
    selectPlace(place);
  } catch (error) {
    if (!(error instanceof ChatError)) console.error(error);
    showAnswer(question, CHAT_MESSAGES[error.type] || CHAT_MESSAGES.other);
    if (error.type === "key") rejectKey("gemini", "המפתח לצ'אט נדחה. מעתיקים אותו מחדש ומדביקים.");
  } finally {
    button.disabled = $("shopAsk").disabled = false;
  }
});

/* ========== מתחילים ========== */
buildList();
if (!keys.gemini) {
  $("askForm").hidden = true;
  $("chatNotice").textContent = "חסר מפתח לצ'אט. לוחצים על \"החלפת מפתחות\" ומדביקים אותו.";
  $("chatNotice").hidden = false;
}
loadMap();
if (!keys.maps && !keys.gemini) openSetup();
