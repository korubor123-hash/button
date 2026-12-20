const translations = {
  en: {
    navEvents:"Events",navAbout:"About",online:"ONLINE",worldAlive:"THE WORLD IS ALIVE",
    headline:"WHAT WILL<br><em>HAPPEN NEXT?</em>",subtitle:"One button. One world. Infinite possibilities.",
    press:"PRESS",hint:"Dare to change the world?",totalPresses:"TOTAL PRESSES",eventsTriggered:"EVENTS TRIGGERED",
    latestEvent:"LATEST EVENT",waiting:"Waiting for the first press...",waitingDesc:"The next click might change everything.",
    localNotice:"Prototype mode: your progress is saved in this browser only.",activity:"ACTIVITY",eventHistory:"Event history",
    noEvents:"No events yet. Be the first.",theExperiment:"THE EXPERIMENT",aboutTitle:"A tiny action.<br>A changing world.",
    aboutText:"Every press adds to the story. Reach milestones, discover rare events, and see how a simple button can make a little corner of the internet feel alive.",
    nextMilestone:"NEXT MILESTONE",footer:"Made for curious minds.",pressed:"Button pressed!",pressAgain:"Press again to discover what happens."
  },
  ru: {
    navEvents:"События",navAbout:"О проекте",online:"В СЕТИ",worldAlive:"МИР ЖИВЁТ",
    headline:"ЧТО БУДЕТ<br><em>ДАЛЬШЕ?</em>",subtitle:"Одна кнопка. Один мир. Бесконечность возможностей.",
    press:"ЖМИ",hint:"Готов изменить этот мир?",totalPresses:"ВСЕГО НАЖАТИЙ",eventsTriggered:"СОБЫТИЙ ЗАПУЩЕНО",
    latestEvent:"ПОСЛЕДНЕЕ СОБЫТИЕ",waiting:"Ждём первого нажатия...",waitingDesc:"Следующий клик может изменить всё.",
    localNotice:"Демо-режим: прогресс сохраняется только в этом браузере.",activity:"АКТИВНОСТЬ",eventHistory:"История событий",
    noEvents:"Событий пока нет. Стань первым.",theExperiment:"ЭКСПЕРИМЕНТ",aboutTitle:"Маленькое действие.<br>Меняющийся мир.",
    aboutText:"Каждое нажатие добавляет новую главу. Достигай целей, открывай редкие события и смотри, как простая кнопка оживляет маленький уголок интернета.",
    nextMilestone:"СЛЕДУЮЩАЯ ЦЕЛЬ",footer:"Создано для любознательных.",pressed:"Кнопка нажата!",pressAgain:"Нажми ещё раз и узнай, что будет дальше."
  }
};

const eventThemes = [
  {theme:"aurora",icon:"✦",en:["Aurora","The sky blooms with electric color."],ru:["Сияние","Небо расцвело электрическими цветами."]},
  {theme:"lowgravity",icon:"☄",en:["Low Gravity","Shapes drift through the air."],ru:["Низкая гравитация","Фигуры парят в воздухе."]},
  {theme:"starlight",icon:"✧",en:["Starlight","A field of stars lights up the world."],ru:["Звёздный свет","Мир озаряется тысячами звёзд."]},
  {theme:"eclipse",icon:"☾",en:["Eclipse","A deep shadow rolls across the screen."],ru:["Затмение","Глубокая тень проходит по экрану."]},
  {theme:"portal",icon:"◎",en:["Portal","A glowing dimensional ring appears."],ru:["Портал","Появляется светящееся кольцо-портал."]},
  {theme:"pixel",icon:"▦",en:["Pixel Storm","Bright pixel fragments cascade through the scene."],ru:["Пиксельный шторм","Яркие пиксели рассыпаются по экрану."]},
  {theme:"nebula",icon:"⋆",en:["Nebula","A violet nebula swirls into view."],ru:["Туманность","На экране закручивается фиолетовая туманность."]},
  {theme:"crystal",icon:"◇",en:["Crystal","Crystal shards rise from the darkness."],ru:["Кристалл","Из темноты поднимаются кристаллические осколки."]},
  {theme:"void",icon:"◉",en:["The Void","The world sinks into a black-and-red dimension."],ru:["Пустота","Мир погружается в чёрно-красное измерение."]},
  {theme:"glitch",icon:"⌁",en:["The 13th Signal","Reality flickers with neon fragments."],ru:["Тринадцатый сигнал","Реальность мерцает неоновыми фрагментами."]},
  {theme:"golden",icon:"⟁",en:["Golden Anomaly","Golden light floods the world."],ru:["Золотая аномалия","Золотой свет заполняет весь мир."]}
];

// 100 × 100 × 100 = 1,000,000 possible generated event combinations.
// They are created on demand, so the site does not need a huge event file.
const eventWords = {
  en: {
    a:["Silent","Hidden","Neon","Ancient","Frozen","Electric","Cosmic","Crystal","Distant","Forgotten","Infinite","Velvet","Solar","Lunar","Quantum","Golden","Scarlet","Violet","Shifting","Secret"],
    b:["signal","garden","comet","echo","machine","island","mirror","constellation","river","kingdom","dimension","lantern","creature","frequency","horizon","memory","fragment","tower","ocean","door"],
    c:["awakens","appears","starts to glow","changes direction","breaks the silence","opens slowly","begins to drift","turns brighter","rearranges the sky","leaves a strange trace","bends the light","starts to pulse","reveals a pattern","crosses the world","shifts into view","unlocks a new path","echoes in the distance","changes its shape","fills the horizon","moves between dimensions"]
  },
  ru: {
    a:["Тихий","Скрытый","Неоновый","Древний","Замёрзший","Электрический","Космический","Хрустальный","Дальний","Забытый","Бесконечный","Бархатный","Солнечный","Лунный","Квантовый","Золотой","Алый","Фиолетовый","Меняющийся","Тайный"],
    b:["сигнал","сад","комета","эхо","механизм","остров","зеркало","созвездие","река","королевство","измерение","фонарь","обитатель","частота","горизонт","воспоминание","осколок","башня","океан","дверь"],
    c:["пробуждается","появляется","начинает светиться","меняет направление","нарушает тишину","медленно открывается","начинает парить","становится ярче","перестраивает небо","оставляет странный след","преломляет свет","начинает пульсировать","раскрывает узор","пересекает мир","возникает на горизонте","открывает новый путь","отзывается вдали","меняет форму","заполняет горизонт","движется между измерениями"]
  }
};
// Expand each compact vocabulary to 100 distinct entries. Combined: 100³ = 1,000,000 variants.
for (const locale of Object.keys(eventWords)) {
  for (const key of ["a","b","c"]) {
    const baseWords = eventWords[locale][key];
    eventWords[locale][key] = Array.from({length:100}, (_,i) =>
      i < baseWords.length ? baseWords[i] : `${baseWords[i % baseWords.length]} ${Math.floor(i / baseWords.length) + 1}`
    );
  }
}
function randomIndex(max){ return Math.floor(Math.random()*max); }
function chooseEvent(){
  const secret = Math.random() < 0.035;
  const theme = eventThemes[randomIndex(eventThemes.length)];
  const lang = eventWords[language];
  const a = lang.a[randomIndex(lang.a.length)];
  const b = lang.b[randomIndex(lang.b.length)];
  const c = lang.c[randomIndex(lang.c.length)];
  const serial = randomIndex(1000000) + 1;
  const title = language === "ru" ? `${a} ${b}` : `${a} ${b}`;
  const description = language === "ru"
    ? `Событие #${serial}: ${a.toLowerCase()} ${b} ${c}. ${theme.ru[1]}`
    : `Event #${serial}: the ${a.toLowerCase()} ${b} ${c}. ${theme.en[1]}`;
  const event = {
    id: `${serial}-${Date.now().toString(36)}`,
    theme: secret ? (Math.random()<0.5 ? "void" : "glitch") : theme.theme,
    icon: secret ? "✦" : theme.icon,
    secret,
    en: [title, description],
    ru: [title, description],
    at: Date.now()
  };
  return event;
}
const milestones = [10,25,50,100,250,500,1000];
const storageKey = "the-button-prototype-v1";
let state = loadState();
let language = localStorage.getItem("the-button-language") || "en";
const $ = id => document.getElementById(id);

function loadState(){
  const empty = {presses:0,eventsTriggered:0,events:[],lastEvent:null,daily:{}};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey)) || {};
    return {...empty,...saved,events:Array.isArray(saved.events)?saved.events:[],daily:saved.daily||{},eventsTriggered:saved.eventsTriggered ?? (saved.events?.length||0)};
  } catch { return empty; }
}
function saveState(){ localStorage.setItem(storageKey,JSON.stringify(state)); }
function t(key){ return translations[language][key] || key; }
function renderLanguage(){
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n; if(translations[language][key]) el.innerHTML=translations[language][key];
  });
  $("languageBtn").textContent=language==="en"?"RU":"EN";
  render();
}
function chooseEvent(){
  const secret = Math.random() < 0.055;
  const pool = secret ? secretEvents : events;
  return {...pool[Math.floor(Math.random()*pool.length)],secret};
}
function press(){
  state.presses++;
  const day = new Date().toISOString().slice(0,10);
  state.daily[day] = (state.daily[day] || 0) + 1;
  let chosen=null;
  const milestone = milestones.includes(state.presses);
  if(milestone || Math.random()<0.32){
    chosen = chooseEvent();
    if(state.presses===13 || (state.presses>0 && state.presses%77===0)){
      chosen = {...chosen,theme:"golden",secret:true,icon:"⟁"};
      chosen.en[0]="YOU ARE THE ANOMALY";
      chosen.ru[0]="ТЫ — АНОМАЛИЯ";
    }
    chosen.at=Date.now();
    state.lastEvent=chosen;
    state.eventsTriggered++;
    state.events.unshift(chosen);
    state.events=state.events.slice(0,12);
  }
  saveState(); render();
  $("pressButton").classList.add("pressed");
  setTimeout(()=>$("pressButton").classList.remove("pressed"),130);
  if(chosen){ document.body.classList.remove("event-flash"); void document.body.offsetWidth; document.body.classList.add("event-flash"); $("sceneLayer").classList.remove("scene-active"); void $("sceneLayer").offsetWidth; $("sceneLayer").classList.add("scene-active"); showToast((chosen.secret?"✦ ":"")+chosen[language][0]); }
  else showToast(t("pressed")+" "+t("pressAgain"));
}
function render(){
  $("pressCount").textContent=state.presses.toLocaleString();
  $("eventCount").textContent=state.eventsTriggered.toLocaleString();
  $("historyCount").textContent=state.events.length;
  if(state.lastEvent){
    $("eventTitle").textContent=state.lastEvent[language][0];
    $("eventDescription").textContent=state.lastEvent[language][1];
    $("eventTime").textContent=new Date(state.lastEvent.at).toLocaleTimeString(language==="ru"?"ru-RU":"en-US",{hour:"2-digit",minute:"2-digit"});
    document.body.dataset.theme = state.lastEvent.theme || "default";
    $("themeTag").textContent = (state.lastEvent.secret ? "✦ SECRET / СЕКРЕТНОЕ · " : "") + (state.lastEvent.theme || "default").toUpperCase();
  } else {
    document.body.dataset.theme = "default";
    $("themeTag").textContent = "DEFAULT WORLD";
  }
  renderActivityChart();
  const list=$("historyList");
  if(!state.events.length){list.innerHTML=`<li class="empty">${t("noEvents")}</li>`;}
  else list.innerHTML=state.events.map(e=>`<li><span class="history-icon">${e.icon}</span><span class="history-copy"><strong>${escapeHTML(e[language][0])}${e.secret?" ✦":""}</strong><small>${escapeHTML(e[language][1])}</small></span></li>`).join("");
  const next=milestones.find(m=>m>state.presses)||1000;
  const previous=[0,...milestones.filter(m=>m<next)].pop();
  $("nextMilestone").textContent=next.toLocaleString()+" "+(language==="ru"?"нажатий":"presses");
  $("progressBar").style.width=Math.min(100,((state.presses-previous)/(next-previous))*100)+"%";
}
function renderActivityChart(){
  const chart = $("activityChart");
  if(!chart) return;
  const days = [];
  for(let i=6;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i);
    const key = d.toISOString().slice(0,10);
    days.push({key,label:d.toLocaleDateString(language==="ru"?"ru-RU":"en-US",{weekday:"short"}),value:state.daily[key]||0});
  }
  const max = Math.max(1,...days.map(x=>x.value));
  chart.innerHTML = days.map(x=>{
    const h = Math.max(4,Math.round((x.value/max)*100));
    return `<div class="chart-column" title="${x.label}: ${x.value}"><span class="chart-value">${x.value}</span><div class="chart-track"><i style="height:${h}%"></i></div><small>${x.label}</small></div>`;
  }).join("");
  $("chartTotal").textContent = days.reduce((sum,x)=>sum+x.value,0).toLocaleString();
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let toastTimer;
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200);}
$("pressButton").addEventListener("click",press);
$("languageBtn").addEventListener("click",()=>{language=language==="en"?"ru":"en";localStorage.setItem("the-button-language",language);renderLanguage();});
$("year").textContent=new Date().getFullYear();
renderLanguage();
