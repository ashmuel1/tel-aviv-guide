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
    description: "מגדל היסטורי מתחילת המאה ה-20, בכניסה ליפו העתיקה." }
];

const CATEGORY_NAMES = { food: "אוכל", beach: "חופים", culture: "תרבות" };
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

const isVisible = (place) => currentFilter === "all" || place.category === currentFilter;

function buildList() {
  for (const place of PLACES) {
    const name = document.createElement("strong");
    name.textContent = place.name;
    const english = document.createElement("span");
    english.textContent = place.en;
    english.lang = "en";

    const button = document.createElement("button");
    button.type = "button";
    button.className = place.category;
    button.append(name, english);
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
  if (!isVisible(place)) setFilter("all");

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
    sign.className = "marker " + place.category;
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
  content.append(description, kids);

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
החזר רק JSON, בלי שום טקסט נוסף, במבנה: {"placeId": "ה-id של המקום מהרשימה", "answer": "תשובה בעברית, עד שני משפטים קצרים"}
רשימת המקומות:
${JSON.stringify(PLACES.map((place) => ({
  id: place.id, name: place.name, category: CATEGORY_NAMES[place.category],
  description: place.description, suitableForKids: place.kids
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

  button.disabled = true;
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
    button.disabled = false;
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
