import React, { useState, useEffect, useCallback } from "react";

// ---------- Content: Kundalik darslar ----------
const DAILY_LESSONS = [
  {
    topic: "Kafeda suhbat",
    words: [
      { en: "order", pron: "o'dr", uz: "buyurtma bermoq", ex_en: "I'd like to order a coffee.", ex_uz: "Men kofe buyurtma qilmoqchiman." },
      { en: "bill", pron: "bil", uz: "hisob-kitob", ex_en: "Can we have the bill, please?", ex_uz: "Hisobni bera olasizmi?" },
      { en: "recommend", pron: "rekomend", uz: "tavsiya qilmoq", ex_en: "What do you recommend?", ex_uz: "Nimani tavsiya qilasiz?" },
      { en: "sparkling water", pron: "sparkling vo'tr", uz: "gazlangan suv", ex_en: "One sparkling water, please.", ex_uz: "Bitta gazlangan suv, iltimos." },
      { en: "leftover", pron: "left-ouvr", uz: "qolgan ovqat", ex_en: "Can I take the leftovers home?", ex_uz: "Qolganini uyga olib keta olamanmi?" },
    ],
  },
  {
    topic: "Sayohat so'zlari",
    words: [
      { en: "boarding pass", pron: "bording pas", uz: "chiptaga chiqish talon", ex_en: "Show your boarding pass, please.", ex_uz: "Boarding pass'ingizni ko'rsating." },
      { en: "delay", pron: "dileyy", uz: "kechikish", ex_en: "The flight has a two-hour delay.", ex_uz: "Parvoz ikki soatga kechikmoqda." },
      { en: "luggage", pron: "lagij", uz: "yuk, bagaj", ex_en: "Where can I collect my luggage?", ex_uz: "Bagajimni qayerdan olsam bo'ladi?" },
      { en: "customs", pron: "kastemz", uz: "bojxona", ex_en: "We passed through customs quickly.", ex_uz: "Bojxonadan tez o'tdik." },
      { en: "itinerary", pron: "aytineereri", uz: "sayohat rejasi", ex_en: "Here's our full itinerary.", ex_uz: "Mana bizning to'liq rejamiz." },
    ],
  },
  {
    topic: "Ish suhbati",
    words: [
      { en: "deadline", pron: "dedlayn", uz: "muddat", ex_en: "The deadline is next Friday.", ex_uz: "Muddat keyingi juma kuni tugaydi." },
      { en: "colleague", pron: "kolig", uz: "hamkasb", ex_en: "My colleague will join the call.", ex_uz: "Hamkasbim qo'ng'iroqqa qo'shiladi." },
      { en: "feedback", pron: "fidbek", uz: "fikr-mulohaza", ex_en: "Could you give me some feedback?", ex_uz: "Menga fikr-mulohaza bera olasizmi?" },
      { en: "postpone", pron: "postpoun", uz: "kechiktirmoq", ex_en: "Let's postpone the meeting.", ex_uz: "Uchrashuvni kechiktiraylik." },
      { en: "workload", pron: "vorkloud", uz: "ish yuki", ex_en: "My workload is heavy this week.", ex_uz: "Bu hafta ish yukim og'ir." },
    ],
  },
  {
    topic: "Kundalik his-tuyg'ular",
    words: [
      { en: "overwhelmed", pron: "ouvrvelmd", uz: "bosim ostida qolgan", ex_en: "I feel a bit overwhelmed today.", ex_uz: "Bugun biroz bosim ostida his qilyapman." },
      { en: "relieved", pron: "rilivd", uz: "yengil tortgan", ex_en: "I'm relieved it's finally over.", ex_uz: "Nihoyat tugaganidan yengil tortdim." },
      { en: "grateful", pron: "greytful", uz: "minnatdor", ex_en: "I'm grateful for your help.", ex_uz: "Yordamingiz uchun minnatdorman." },
      { en: "exhausted", pron: "igzostid", uz: "charchagan", ex_en: "I'm exhausted after work.", ex_uz: "Ishdan keyin juda charchadim." },
      { en: "excited", pron: "iksaytid", uz: "hayajonlangan", ex_en: "I'm excited about the trip.", ex_uz: "Sayohatdan hayajondaman." },
    ],
  },
  {
    topic: "Do'kon va xarid",
    words: [
      { en: "refund", pron: "rifand", uz: "pulni qaytarish", ex_en: "Can I get a refund?", ex_uz: "Pulimni qaytarib olsam bo'ladimi?" },
      { en: "receipt", pron: "risit", uz: "chek", ex_en: "Keep your receipt just in case.", ex_uz: "Har ehtimolga qarshi chekni saqlang." },
      { en: "discount", pron: "diskaunt", uz: "chegirma", ex_en: "Is there a discount today?", ex_uz: "Bugun chegirma bormi?" },
      { en: "try on", pron: "tray on", uz: "kiyib ko'rmoq", ex_en: "Can I try this on?", ex_uz: "Buni kiyib ko'rsam bo'ladimi?" },
      { en: "exchange", pron: "ikscheynj", uz: "almashtirmoq", ex_en: "I'd like to exchange this shirt.", ex_uz: "Bu ko'ylakni almashtirmoqchiman." },
    ],
  },
  {
    topic: "Uy va turmush",
    words: [
      { en: "chores", pron: "cho'rz", uz: "uy yumushlari", ex_en: "I do my chores every weekend.", ex_uz: "Men uy yumushlarini har hafta oxirida qilaman." },
      { en: "tidy up", pron: "taydi ap", uz: "tartibga keltirmoq", ex_en: "Can you tidy up your room?", ex_uz: "Xonangizni tartibga keltira olasizmi?" },
      { en: "errand", pron: "errend", uz: "topshiriq, ish", ex_en: "I need to run a quick errand.", ex_uz: "Menga tezda bir ish qilib kelish kerak." },
      { en: "household", pron: "haushould", uz: "uy xo'jaligi", ex_en: "Household expenses keep rising.", ex_uz: "Uy xo'jaligi xarajatlari ortib bormoqda." },
      { en: "routine", pron: "rutin", uz: "odat, tartib", ex_en: "I have a morning routine.", ex_uz: "Mening ertalabki odatim bor." },
    ],
  },
  {
    topic: "Sog'liq haqida suhbat",
    words: [
      { en: "appointment", pron: "epointment", uz: "qabulga yozilish", ex_en: "I have a doctor's appointment tomorrow.", ex_uz: "Ertaga shifokor qabuliga yozilganman." },
      { en: "symptom", pron: "simptom", uz: "alomat", ex_en: "What symptoms are you having?", ex_uz: "Qanday alomatlar bezovta qilyapti?" },
      { en: "prescription", pron: "priskripshn", uz: "retsept", ex_en: "The doctor gave me a prescription.", ex_uz: "Shifokor menga retsept berdi." },
      { en: "recover", pron: "rikavr", uz: "tuzalmoq", ex_en: "I hope you recover soon.", ex_uz: "Tezda tuzalib ketishingizni tilayman." },
      { en: "checkup", pron: "chekap", uz: "tibbiy tekshiruv", ex_en: "I go for a checkup every year.", ex_uz: "Men har yili tibbiy tekshiruvdan o'taman." },
    ],
  },
];

const DAILY_LEVELS = ["Boshlang'ich", "O'rta", "Yuqori"];

// ---------- Content: IELTS — bandlarga bo'lingan ----------
const IELTS_LESSONS = [
  {
    band: "5.5–6.0",
    topic: "Atrof-muhit",
    task: { en: "Some people think environmental problems are too big for individuals to solve. To what extent do you agree?", uz: "Ba'zilar atrof-muhit muammolari individlar hal qila olmaydigan darajada katta deb hisoblaydi. Siz qay darajada rozisiz?" },
    words: [
      { en: "sustainable", pron: "sasteynebl", uz: "barqaror", ex_en: "We need a more sustainable approach to farming.", ex_uz: "Bizga qishloq xo'jaligiga barqarorroq yondashuv kerak." },
      { en: "depletion", pron: "diplishn", uz: "tugab borish, kamayish", ex_en: "The depletion of natural resources is accelerating.", ex_uz: "Tabiiy resurslarning tugab borishi tezlashmoqda." },
      { en: "emission", pron: "imishn", uz: "chiqindi (gaz)", ex_en: "Governments are trying to cut carbon emissions.", ex_uz: "Hukumatlar uglerod chiqindilarini kamaytirishga harakat qilmoqda." },
      { en: "renewable", pron: "rinyuebl", uz: "qayta tiklanadigan", ex_en: "Renewable energy is becoming cheaper every year.", ex_uz: "Qayta tiklanadigan energiya har yili arzonlashib bormoqda." },
      { en: "biodiversity", pron: "bayoudayversiti", uz: "biologik xilma-xillik", ex_en: "Deforestation threatens global biodiversity.", ex_uz: "O'rmonlarning kesilishi global biologik xilma-xillikka tahdid solmoqda." },
    ],
  },
  {
    band: "5.5–6.0",
    topic: "Ta'lim",
    task: { en: "Discuss the advantages and disadvantages of standardized testing in schools.", uz: "Maktablarda standartlashtirilgan testlarning afzallik va kamchiliklarini muhokama qiling." },
    words: [
      { en: "curriculum", pron: "kerikyulem", uz: "o'quv dasturi", ex_en: "The school revised its curriculum last year.", ex_uz: "Maktab o'tgan yili o'quv dasturini qayta ko'rib chiqdi." },
      { en: "rote learning", pron: "rout lerning", uz: "yodlab o'rganish", ex_en: "Critics argue rote learning discourages creativity.", ex_uz: "Tanqidchilar yodlab o'rganish ijodkorlikni cheklaydi deb ta'kidlaydi." },
      { en: "literacy", pron: "literesi", uz: "savodxonlik", ex_en: "Literacy rates have improved significantly.", ex_uz: "Savodxonlik darajasi sezilarli darajada oshdi." },
      { en: "tuition fees", pron: "tyuishn fiz", uz: "o'qish to'lovi", ex_en: "Tuition fees have risen sharply this decade.", ex_uz: "Bu o'n yillikda o'qish to'lovlari keskin oshdi." },
      { en: "vocational training", pron: "voukeyshnl treyning", uz: "kasb-hunar ta'limi", ex_en: "Vocational training prepares students for specific careers.", ex_uz: "Kasb-hunar ta'limi talabalarni aniq kasblarga tayyorlaydi." },
    ],
  },
  {
    band: "5.5–6.0",
    topic: "Ish va martaba",
    task: { en: "Some believe job satisfaction is more important than salary. Discuss both views and give your opinion.", uz: "Ba'zilar ishdan mamnunlik maoshdan muhimroq deb hisoblaydi. Ikkala fikrni muhokama qiling va o'z fikringizni bildiring." },
    words: [
      { en: "unemployment", pron: "animploiment", uz: "ishsizlik", ex_en: "Unemployment has fallen this year.", ex_uz: "Bu yil ishsizlik darajasi pasaydi." },
      { en: "qualification", pron: "kvolifikeyshn", uz: "malaka", ex_en: "This job requires a specific qualification.", ex_uz: "Bu ish ma'lum bir malakani talab qiladi." },
      { en: "promotion", pron: "promoushn", uz: "lavozimni oshirish", ex_en: "She received a promotion last month.", ex_uz: "U o'tgan oyda lavozimi oshirildi." },
      { en: "workforce", pron: "vorkfors", uz: "ishchi kuchi", ex_en: "Technology is reshaping the workforce.", ex_uz: "Texnologiya ishchi kuchini qayta shakllantirmoqda." },
      { en: "redundant", pron: "ridandant", uz: "ishdan bo'shatilgan", ex_en: "Many workers were made redundant.", ex_uz: "Ko'plab ishchilar ishdan bo'shatildi." },
    ],
  },
  {
    band: "6.5–7.0",
    topic: "Texnologiya",
    task: { en: "Some argue that automation will lead to widespread unemployment. Discuss both views and give your opinion.", uz: "Ba'zilar avtomatlashtirish keng ko'lamli ishsizlikka olib keladi deb ta'kidlaydi. Ikkala fikrni muhokama qiling va o'z fikringizni bildiring." },
    words: [
      { en: "automation", pron: "otomeyshn", uz: "avtomatlashtirish", ex_en: "Automation has transformed the manufacturing industry.", ex_uz: "Avtomatlashtirish ishlab chiqarish sohasini o'zgartirib yubordi." },
      { en: "obsolete", pron: "obsolit", uz: "eskirgan", ex_en: "Many traditional skills are becoming obsolete.", ex_uz: "Ko'plab an'anaviy ko'nikmalar eskirib bormoqda." },
      { en: "artificial intelligence", pron: "artifishl intelijens", uz: "sun'iy intellekt", ex_en: "Artificial intelligence is reshaping how we work.", ex_uz: "Sun'iy intellekt biz ishlash usulimizni qayta shakllantirmoqda." },
      { en: "cybersecurity", pron: "saybersekyuriti", uz: "kiberxavfsizlik", ex_en: "Companies invest heavily in cybersecurity.", ex_uz: "Kompaniyalar kiberxavfsizlikka katta mablag' sarflaydi." },
      { en: "innovation", pron: "inoveyshn", uz: "innovatsiya", ex_en: "Innovation drives long-term economic growth.", ex_uz: "Innovatsiya uzoq muddatli iqtisodiy o'sishni ta'minlaydi." },
    ],
  },
  {
    band: "6.5–7.0",
    topic: "Globallashuv",
    task: { en: "To what extent has globalization made the world's cultures more similar?", uz: "Globallashuv dunyo madaniyatlarini qay darajada bir-biriga o'xshash qilib qo'ydi?" },
    words: [
      { en: "interdependence", pron: "interdipendens", uz: "o'zaro bog'liqlik", ex_en: "Global trade has increased economic interdependence.", ex_uz: "Global savdo iqtisodiy o'zaro bog'liqlikni oshirdi." },
      { en: "multinational", pron: "maltinashnl", uz: "transmilliy", ex_en: "Multinational corporations operate across many countries.", ex_uz: "Transmilliy korporatsiyalar ko'plab davlatlarda faoliyat yuritadi." },
      { en: "homogenization", pron: "homojenizeyshn", uz: "bir xillashuv", ex_en: "Critics warn of the cultural homogenization caused by global media.", ex_uz: "Tanqidchilar global media keltirib chiqargan madaniy bir xillashuvdan ogohlantiradi." },
      { en: "outsourcing", pron: "autsorsing", uz: "tashqi manbalardan foydalanish", ex_en: "Many firms rely on outsourcing to cut costs.", ex_uz: "Ko'plab firmalar xarajatlarni kamaytirish uchun tashqi manbalardan foydalanishga tayanadi." },
      { en: "trade barrier", pron: "treyd berier", uz: "savdo to'sig'i", ex_en: "The agreement removed several trade barriers.", ex_uz: "Kelishuv bir qancha savdo to'siqlarini bartaraf etdi." },
    ],
  },
  {
    band: "6.5–7.0",
    topic: "Shahar va qishloq hayoti",
    task: { en: "More people are moving to cities. What are the causes and effects of this trend?", uz: "Ko'proq odamlar shaharlarga ko'chib o'tmoqda. Bu tendensiyaning sabab va oqibatlari nimada?" },
    words: [
      { en: "urbanization", pron: "erbenizeyshn", uz: "urbanizatsiya", ex_en: "Rapid urbanization has put pressure on housing.", ex_uz: "Tezkor urbanizatsiya uy-joyga bosim o'tkazdi." },
      { en: "infrastructure", pron: "infrastrakcher", uz: "infratuzilma", ex_en: "The city invested in new infrastructure.", ex_uz: "Shahar yangi infratuzilmaga mablag' sarfladi." },
      { en: "overcrowding", pron: "ouvrkrauding", uz: "ortiqcha zichlik", ex_en: "Overcrowding is a major issue in big cities.", ex_uz: "Ortiqcha zichlik katta shaharlarda jiddiy muammo." },
      { en: "migration", pron: "maygreyshn", uz: "migratsiya", ex_en: "Migration to cities continues to grow.", ex_uz: "Shaharlarga migratsiya o'sishda davom etmoqda." },
      { en: "amenities", pron: "emenitiz", uz: "qulayliklar", ex_en: "The area offers excellent amenities.", ex_uz: "Bu hudud ajoyib qulayliklarni taklif etadi." },
    ],
  },
  {
    band: "7.5+",
    topic: "Sog'liqni saqlash",
    task: { en: "Governments should be responsible for public health, not individuals. Do you agree or disagree?", uz: "Jamoat salomatligi uchun individlar emas, hukumat javobgar bo'lishi kerak. Siz roziysizmi yoki yo'qmi?" },
    words: [
      { en: "sedentary lifestyle", pron: "sedenteri layfstayl", uz: "harakatsiz turmush tarzi", ex_en: "A sedentary lifestyle increases health risks.", ex_uz: "Harakatsiz turmush tarzi sog'liq uchun xavfni oshiradi." },
      { en: "life expectancy", pron: "layf ikspektensi", uz: "kutilayotgan umr davomiyligi", ex_en: "Life expectancy has risen due to better healthcare.", ex_uz: "Yaxshiroq tibbiy xizmat tufayli kutilayotgan umr davomiyligi oshdi." },
      { en: "epidemic", pron: "epidemik", uz: "epidemiya", ex_en: "Obesity has been described as a modern epidemic.", ex_uz: "Semizlik zamonaviy epidemiya sifatida ta'riflanadi." },
      { en: "malnutrition", pron: "malnyutrishn", uz: "yetarli ovqatlanmaslik", ex_en: "Malnutrition remains a serious problem in some regions.", ex_uz: "Ba'zi hududlarda yetarli ovqatlanmaslik jiddiy muammo bo'lib qolmoqda." },
      { en: "preventive care", pron: "priventiv ker", uz: "profilaktik yordam", ex_en: "Preventive care can reduce long-term healthcare costs.", ex_uz: "Profilaktik yordam uzoq muddatli tibbiy xarajatlarni kamaytirishi mumkin." },
    ],
  },
  {
    band: "7.5+",
    topic: "Jinoyat va jazo",
    task: { en: "Some people believe prison is the best way to deal with criminals. Others believe rehabilitation is more effective. Discuss both views.", uz: "Ba'zilar qamoq jinoyatchilar bilan kurashishning eng yaxshi yo'li deb hisoblaydi. Boshqalar qayta tarbiyalash samaraliroq deb o'ylaydi. Ikkala fikrni muhokama qiling." },
    words: [
      { en: "deterrent", pron: "ditarrent", uz: "oldini oluvchi omil", ex_en: "Prison is meant to act as a deterrent.", ex_uz: "Qamoq oldini oluvchi omil sifatida xizmat qilishi kerak." },
      { en: "rehabilitation", pron: "rihabiliteyshn", uz: "qayta tarbiyalash", ex_en: "Rehabilitation programs help reduce reoffending.", ex_uz: "Qayta tarbiyalash dasturlari qayta jinoyatni kamaytirishga yordam beradi." },
      { en: "reoffend", pron: "riofend", uz: "qayta jinoyat sodir etmoq", ex_en: "Many prisoners reoffend after release.", ex_uz: "Ko'plab mahbuslar ozod bo'lgandan keyin qayta jinoyat sodir etadi." },
      { en: "custodial sentence", pron: "kastoudiel sentens", uz: "qamoq jazosi", ex_en: "The judge gave him a custodial sentence.", ex_uz: "Sudya unga qamoq jazosini berdi." },
      { en: "juvenile", pron: "juvenayl", uz: "voyaga yetmagan", ex_en: "Juvenile crime rates have declined.", ex_uz: "Voyaga yetmaganlar jinoyatchiligi darajasi pasaydi." },
    ],
  },
];

const IELTS_BANDS = ["5.5–6.0", "6.5–7.0", "7.5+"];

// ---------- Content: Grammatika asoslari ----------
const GRAMMAR_LESSONS = [
  {
    topic: "Present Simple",
    words: [
      { en: "I work every day.", uz: "Doimiy odat yoki haqiqatni ifodalaydi", ex_en: "She lives in Tashkent.", ex_uz: "U Toshkentda yashaydi." },
      { en: "He doesn't like coffee.", uz: "Inkor: doesn't/don't + fe'l", ex_en: "They don't work on Sundays.", ex_uz: "Ular yakshanba kunlari ishlamaydi." },
      { en: "Does she speak English?", uz: "Savol: Does/Do + ega + fe'l", ex_en: "Do you understand this?", ex_uz: "Buni tushunyapsizmi?" },
      { en: "The sun rises in the east.", uz: "Umumiy haqiqatlar uchun ishlatiladi", ex_en: "Water boils at 100 degrees.", ex_uz: "Suv 100 darajada qaynaydi." },
      { en: "I usually wake up at 7.", uz: "Vaqt qo'shimchalari: usually, often, always", ex_en: "He always arrives on time.", ex_uz: "U doim vaqtida keladi." },
    ],
  },
  {
    topic: "Past Simple",
    words: [
      { en: "I visited Samarkand last year.", uz: "O'tgan zamon: tugallangan harakat", ex_en: "We watched a movie yesterday.", ex_uz: "Biz kecha kino ko'rdik." },
      { en: "She didn't call me.", uz: "Inkor: didn't + fe'lning boshlang'ich shakli", ex_en: "They didn't finish the project.", ex_uz: "Ular loyihani tugatmadi." },
      { en: "Did you see that?", uz: "Savol: Did + ega + fe'l", ex_en: "Did he pass the exam?", ex_uz: "U imtihondan o'tdimi?" },
      { en: "I went there twice.", uz: "'Go' fe'lining noto'g'ri shakli: went", ex_en: "She bought a new phone.", ex_uz: "U yangi telefon sotib oldi." },
      { en: "It rained all day yesterday.", uz: "Aniq o'tgan vaqt bilan ishlatiladi", ex_en: "We finished work at 6 pm.", ex_uz: "Biz ishni soat 18:00 da tugatdik." },
    ],
  },
  {
    topic: "Present Perfect",
    words: [
      { en: "I have finished my homework.", uz: "O'tmish va hozirni bog'laydi: have/has + III forma", ex_en: "She has completed the report.", ex_uz: "U hisobotni tugatdi." },
      { en: "Have you ever been to London?", uz: "Tajriba haqida savol: Have you ever...?", ex_en: "Has he ever tried sushi?", ex_uz: "U hech sushi yeb ko'rganmi?" },
      { en: "I haven't seen him today.", uz: "Inkor: haven't/hasn't + III forma", ex_en: "We haven't decided yet.", ex_uz: "Biz hali qaror qilmadik." },
      { en: "They have lived here for 5 years.", uz: "'for' — davomiylik bilan ishlatiladi", ex_en: "I have known her for years.", ex_uz: "Men uni yillar davomida bilaman." },
      { en: "She has worked here since 2020.", uz: "'since' — boshlanish nuqtasi bilan ishlatiladi", ex_en: "He has studied here since May.", ex_uz: "U bu yerda maydan beri o'qiydi." },
    ],
  },
];

const TRACKS = {
  daily: { label: "Kundalik ingliz tili", short: "KUNDALIK" },
  ielts: { label: "IELTS tayyorgarlik", short: "IELTS" },
  grammar: { label: "Grammatika asoslari", short: "GRAMMATIKA" },
};

function speak(text) {
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

function SpeakerButton({ text, style }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); speak(text); }} style={{ ...styles.speakerBtn, ...style }} aria-label="Talaffuzni eshitish">
      🔊
    </button>
  );
}

function StampIcon({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="46" fill="none" stroke="#C89B4A" strokeWidth="3" strokeDasharray="4 3" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#C89B4A" strokeWidth="2" />
      <text x="50" y="46" textAnchor="middle" fontSize="11" fill="#C89B4A" fontFamily="'IBM Plex Mono', monospace" letterSpacing="1">BAJARILDI</text>
      <text x="50" y="64" textAnchor="middle" fontSize="18" fill="#C89B4A" fontFamily="'IBM Plex Mono', monospace">✓</text>
    </svg>
  );
}

export default function App() {
  const [profile, setProfile] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const [track, setTrack] = useState(null);
  const [dailyLevel, setDailyLevel] = useState(null);
  const [ieltsBand, setIeltsBand] = useState(null);
  const [screen, setScreen] = useState("loading");
  const [dayIndex, setDayIndex] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizOptions, setQuizOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [wrongWords, setWrongWords] = useState([]);
  const [streak, setStreak] = useState(0);
  const [completedDays, setCompletedDays] = useState([]);
  const [totalCompleted, setTotalCompleted] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("profile", false);
        if (res && res.value) {
          const data = JSON.parse(res.value);
          setProfile(data);
          setScreen("trackSelect");
        } else {
          setScreen("onboarding");
        }
      } catch (e) {
        setScreen("onboarding");
      }
      try {
        const t = await window.storage.get("total-completed", false);
        if (t && t.value) setTotalCompleted(JSON.parse(t.value));
      } catch (e) {}
    })();
  }, []);

  async function saveProfileAndContinue() {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    const data = { name: trimmed };
    setProfile(data);
    try {
      await window.storage.set("profile", JSON.stringify(data), false);
    } catch (e) {}
    setScreen("trackSelect");
  }

  function lessonsForCurrentSelection() {
    if (track === "daily") return DAILY_LESSONS;
    if (track === "ielts" && ieltsBand) return IELTS_LESSONS.filter((l) => l.band === ieltsBand);
    if (track === "grammar") return GRAMMAR_LESSONS;
    return [];
  }
  const lessons = lessonsForCurrentSelection();
  const lesson = lessons[dayIndex];

  function progressKey() {
    if (track === "daily") return `progress-daily-${dailyLevel}`;
    if (track === "ielts") return `progress-ielts-${ieltsBand}`;
    if (track === "grammar") return `progress-grammar`;
    return null;
  }

  function chooseTrack(key) {
    setTrack(key);
    if (key === "daily") setScreen("levelSelect");
    else if (key === "ielts") setScreen("bandSelect");
    else loadProgressAndGoHomeWith("grammar", null, null);
  }

  async function chooseDailyLevel(level) {
    setDailyLevel(level);
    await loadProgressAndGoHomeWith("daily", level, null);
  }

  async function chooseBand(band) {
    setIeltsBand(band);
    await loadProgressAndGoHomeWith("ielts", null, band);
  }

  async function loadProgressAndGoHomeWith(trk, level, band) {
    const key = trk === "daily" ? `progress-daily-${level}` : trk === "ielts" ? `progress-ielts-${band}` : "progress-grammar";
    const list = trk === "daily" ? DAILY_LESSONS : trk === "ielts" ? IELTS_LESSONS.filter((l) => l.band === band) : GRAMMAR_LESSONS;
    try {
      const res = await window.storage.get(key, false);
      if (res && res.value) {
        const data = JSON.parse(res.value);
        setStreak(data.streak || 0);
        setCompletedDays(data.completedDays || []);
        setDayIndex(Math.min(data.completedDays ? data.completedDays.length : 0, list.length - 1));
      } else {
        setStreak(0);
        setCompletedDays([]);
        setDayIndex(0);
      }
    } catch (e) {
      setStreak(0);
      setCompletedDays([]);
      setDayIndex(0);
    }
    setScreen("home");
  }

  const saveProgress = useCallback(async (key, newStreak, newCompleted) => {
    try {
      await window.storage.set(key, JSON.stringify({ streak: newStreak, completedDays: newCompleted }), false);
    } catch (e) {}
  }, []);

  function startLesson() {
    setCardIdx(0);
    setFlipped(false);
    setWrongWords([]);
    setScreen("flash");
  }

  function nextCard() {
    if (cardIdx < lesson.words.length - 1) {
      setFlipped(false);
      setCardIdx(cardIdx + 1);
    } else {
      startQuiz();
    }
  }

  function startQuiz() {
    setQuizIdx(0);
    setScore(0);
    setSelected(null);
    setWrongWords([]);
    setQuizOptions(makeOptions(0));
    setScreen("quiz");
  }

  function makeOptions(idx) {
    const correct = lesson.words[idx].uz;
    const pool = lesson.words.filter((_, i) => i !== idx).map((w) => w.uz);
    const distractors = shuffle(pool).slice(0, 2);
    return shuffle([correct, ...distractors]);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function chooseAnswer(opt) {
    if (selected) return;
    setSelected(opt);
    const correct = opt === lesson.words[quizIdx].uz;
    const nextScore = correct ? score + 1 : score;
    const nextWrong = correct ? wrongWords : [...wrongWords, lesson.words[quizIdx]];
    setTimeout(() => {
      if (quizIdx < lesson.words.length - 1) {
        const next = quizIdx + 1;
        setQuizIdx(next);
        setQuizOptions(makeOptions(next));
        setSelected(null);
        setScore(nextScore);
        setWrongWords(nextWrong);
      } else {
        setScore(nextScore);
        setWrongWords(nextWrong);
        if (nextWrong.length > 0) {
          setScreen("review");
        } else if (track === "ielts" && lesson.task) {
          setScreen("task");
        } else {
          finishLesson();
        }
      }
    }, 700);
  }

  function afterReview() {
    if (track === "ielts" && lesson.task) setScreen("task");
    else finishLesson();
  }

  async function finishLesson() {
    const isNew = !completedDays.includes(dayIndex);
    const newCompleted = isNew ? [...completedDays, dayIndex] : completedDays;
    const newStreak = isNew ? streak + 1 : streak;
    setCompletedDays(newCompleted);
    setStreak(newStreak);
    saveProgress(progressKey(), newStreak, newCompleted);

    if (isNew && profile) {
      const newTotal = totalCompleted + 1;
      setTotalCompleted(newTotal);
      try {
        await window.storage.set("total-completed", JSON.stringify(newTotal), false);
        await window.storage.set(`leaderboard:${profile.name}`, JSON.stringify({ name: profile.name, total: newTotal }), true);
      } catch (e) {}
    }
    setScreen("result");
  }

  function goHomeNextDay() {
    const next = Math.min(dayIndex + 1, lessons.length - 1);
    setDayIndex(next);
    setScreen("home");
  }

  async function openLeaderboard() {
    setLeaderboardLoading(true);
    setScreen("leaderboard");
    try {
      const list = await window.storage.list("leaderboard:", true);
      const keys = list && list.keys ? list.keys : [];
      const entries = [];
      for (const k of keys) {
        try {
          const res = await window.storage.get(k, true);
          if (res && res.value) entries.push(JSON.parse(res.value));
        } catch (e) {}
      }
      entries.sort((a, b) => b.total - a.total);
      setLeaderboard(entries.slice(0, 10));
    } catch (e) {
      setLeaderboard([]);
    }
    setLeaderboardLoading(false);
  }

  if (screen === "loading") {
    return (
      <div style={styles.appShell}>
        <div style={styles.phone}>
          <p style={{ color: "#F6EFDF", fontFamily: "'IBM Plex Mono', monospace", padding: 24 }}>Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.appShell}>
      <style>{fontImports}</style>
      <div style={styles.phone}>
        <div style={styles.statusRow}>
          <span style={styles.brand}>{track ? TRACKS[track].short : "ENGLISH DAILY"}</span>
          {track && <span style={styles.streakBadge}>🔥 {streak} kun</span>}
        </div>

        {screen === "onboarding" && (
          <OnboardingScreen nameInput={nameInput} setNameInput={setNameInput} onContinue={saveProfileAndContinue} />
        )}

        {screen === "trackSelect" && (
          <TrackSelectScreen name={profile ? profile.name : ""} totalCompleted={totalCompleted} onChoose={chooseTrack} onLeaderboard={openLeaderboard} />
        )}

        {screen === "levelSelect" && (
          <LevelSelectScreen title="Darajangizni tanlang" subtitle="Progress darajangiz bo'yicha alohida saqlanadi" options={DAILY_LEVELS} onChoose={chooseDailyLevel} onBack={() => setScreen("trackSelect")} />
        )}

        {screen === "bandSelect" && (
          <LevelSelectScreen title="IELTS maqsad ballingizni tanlang" subtitle="Har bir band darajasi uchun alohida mavzular va lug'at" options={IELTS_BANDS} onChoose={chooseBand} onBack={() => setScreen("trackSelect")} />
        )}

        {screen === "home" && lesson && (
          <HomeScreen
            name={profile ? profile.name : ""}
            lesson={lesson}
            dayIndex={dayIndex}
            totalDays={lessons.length}
            completedCount={completedDays.length}
            completed={completedDays.includes(dayIndex)}
            levelLabel={track === "daily" ? dailyLevel : track === "ielts" ? `Band ${ieltsBand}` : "Asoslar"}
            onStart={startLesson}
            onSwitchTrack={() => setScreen("trackSelect")}
          />
        )}

        {screen === "flash" && (
          <FlashScreen word={lesson.words[cardIdx]} cardIdx={cardIdx} total={lesson.words.length} flipped={flipped} onFlip={() => setFlipped((f) => !f)} onNext={nextCard} />
        )}

        {screen === "quiz" && (
          <QuizScreen word={lesson.words[quizIdx]} options={quizOptions} selected={selected} quizIdx={quizIdx} total={lesson.words.length} onChoose={chooseAnswer} />
        )}

        {screen === "review" && <ReviewScreen words={wrongWords} onContinue={afterReview} />}

        {screen === "task" && lesson.task && <TaskScreen task={lesson.task} words={lesson.words} onDone={finishLesson} />}

        {screen === "result" && (
          <ResultScreen score={score} total={lesson.words.length} topic={lesson.topic} hasNext={dayIndex < lessons.length - 1} onContinue={goHomeNextDay} onHome={() => setScreen("home")} />
        )}

        {screen === "leaderboard" && (
          <LeaderboardScreen loading={leaderboardLoading} entries={leaderboard} myName={profile ? profile.name : ""} onBack={() => setScreen("trackSelect")} />
        )}
      </div>
    </div>
  );
}

function OnboardingScreen({ nameInput, setNameInput, onContinue }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>XUSH KELIBSIZ</p>
      <h1 style={styles.title}>Ismingiz nima?</h1>
      <p style={styles.subtitle}>Shunda darslaringiz aynan siz uchun saqlanadi va qolgan joyidan davom etadi</p>
      <input style={styles.textInput} placeholder="Ism familiyangiz" value={nameInput} onChange={(e) => setNameInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") onContinue(); }} />
      <button style={styles.primaryBtn} onClick={onContinue} disabled={!nameInput.trim()}>Davom etish</button>
    </div>
  );
}

function TrackSelectScreen({ name, totalCompleted, onChoose, onLeaderboard }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>{name ? `SALOM, ${name.toUpperCase()}` : "YO'NALISHNI TANLANG"}</p>
      <h1 style={styles.title}>Nimani o'rganamiz?</h1>
      <p style={styles.subtitle}>Jami tugatilgan darslar: {totalCompleted}</p>

      <button style={styles.trackCard} onClick={() => onChoose("daily")}>
        <span style={styles.trackCardTitle}>Kundalik ingliz tili</span>
        <span style={styles.trackCardDesc}>Kafe, sayohat, ish, uy, sog'liq — real hayotdagi suhbatlar</span>
      </button>

      <button style={styles.trackCard} onClick={() => onChoose("ielts")}>
        <span style={styles.trackCardTitle}>IELTS tayyorgarlik</span>
        <span style={styles.trackCardDesc}>Band darajangizga mos akademik lug'at + vazifalar</span>
      </button>

      <button style={styles.trackCard} onClick={() => onChoose("grammar")}>
        <span style={styles.trackCardTitle}>Grammatika asoslari</span>
        <span style={styles.trackCardDesc}>Present Simple, Past Simple, Present Perfect</span>
      </button>

      <button style={styles.secondaryBtn} onClick={onLeaderboard}>🏆 Reytingni ko'rish</button>
    </div>
  );
}

function LevelSelectScreen({ title, subtitle, options, onChoose, onBack }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>DARAJA</p>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.subtitle}>{subtitle}</p>
      {options.map((opt) => (
        <button key={opt} style={styles.trackCard} onClick={() => onChoose(opt)}>
          <span style={styles.trackCardTitle}>{opt}</span>
        </button>
      ))}
      <button style={styles.secondaryBtn} onClick={onBack}>Orqaga</button>
    </div>
  );
}

function HomeScreen({ name, lesson, dayIndex, totalDays, completedCount, completed, levelLabel, onStart, onSwitchTrack }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>{name ? `${name} · ` : ""}{levelLabel} · {dayIndex + 1}-KUN / {totalDays}</p>
      <h1 style={styles.title}>{lesson.topic}</h1>
      <p style={styles.subtitle}>5 ta yangi so'z · flashcard + mini test{lesson.task ? " + vazifa" : ""} · ~{lesson.task ? 12 : 7} daqiqa</p>

      <div style={styles.statsRow}>
        <div style={styles.statBox}>
          <span style={styles.statNum}>{completedCount}</span>
          <span style={styles.statLabel}>tugatilgan dars</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statNum}>{completedCount * 5}</span>
          <span style={styles.statLabel}>o'rganilgan so'z</span>
        </div>
      </div>

      <div style={styles.wordPreview}>
        {lesson.words.slice(0, 3).map((w, i) => (
          <div key={i} style={styles.previewChip}>{w.en.length > 16 ? w.en.slice(0, 16) + "…" : w.en}</div>
        ))}
        <div style={{ ...styles.previewChip, opacity: 0.5 }}>+2</div>
      </div>

      {completed ? (
        <div style={styles.doneRow}>
          <StampIcon size={40} />
          <span style={{ color: "#3E7C74", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>Bu dars bajarilgan</span>
        </div>
      ) : null}

      <button style={styles.primaryBtn} onClick={onStart}>{completed ? "Qayta ko'rib chiqish" : completedCount > 0 ? "Davom ettirish" : "Darsni boshlash"}</button>
      <button style={styles.secondaryBtn} onClick={onSwitchTrack}>Yo'nalish / darajani almashtirish</button>

      <div style={styles.passportStrip}>
        {Array.from({ length: totalDays }).map((_, i) => (
          <div key={i} style={{ ...styles.strampDot, background: dayIndex === i ? "#C89B4A" : "transparent", borderColor: "#C89B4A" }} />
        ))}
      </div>
    </div>
  );
}

function FlashScreen({ word, cardIdx, total, flipped, onFlip, onNext }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>SO'Z {cardIdx + 1} / {total}</p>
      <div style={styles.cardArea} onClick={onFlip}>
        <div style={{ ...styles.flashcard, transform: flipped ? "rotateY(180deg)" : "none" }}>
          <div style={{ ...styles.cardFace, ...styles.cardFront }}>
            <div style={styles.wordRow}>
              <span style={{ ...styles.wordEn, fontSize: word.en.length > 20 ? 20 : 34 }}>{word.en}</span>
              <SpeakerButton text={word.en} style={{ position: "static" }} />
            </div>
            {word.pron && <span style={styles.pronText}>[{word.pron}]</span>}
            <span style={styles.tapHint}>bosing — tarjimani ko'rish</span>
          </div>
          <div style={{ ...styles.cardFace, ...styles.cardBack }}>
            <span style={{ ...styles.wordUz, fontSize: word.uz.length > 30 ? 18 : 26 }}>{word.uz}</span>
            <p style={styles.example}>"{word.ex_en}"</p>
            <p style={styles.exampleUz}>{word.ex_uz}</p>
            <SpeakerButton text={word.ex_en} style={{ marginTop: 10, position: "static" }} />
          </div>
        </div>
      </div>
      <button style={styles.primaryBtn} onClick={onNext}>{cardIdx === total - 1 ? "Testga o'tish" : "Keyingi so'z"}</button>
    </div>
  );
}

function QuizScreen({ word, options, selected, quizIdx, total, onChoose }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>TEST {quizIdx + 1} / {total}</p>
      <h2 style={{ ...styles.quizWord, fontSize: word.en.length > 20 ? 20 : 32 }}>{word.en}</h2>
      <p style={styles.quizPrompt}>Bu qaysi qoida/tarjimaga mos?</p>
      <div style={styles.optionsCol}>
        {options.map((opt, i) => {
          const isCorrect = opt === word.uz;
          const isSelected = selected === opt;
          let bg = "#1F3150";
          if (selected) {
            if (isCorrect) bg = "#3E7C74";
            else if (isSelected) bg = "#E1613F";
          }
          return (
            <button key={i} style={{ ...styles.optionBtn, background: bg }} onClick={() => onChoose(opt)} disabled={!!selected}>{opt}</button>
          );
        })}
      </div>
    </div>
  );
}

function ReviewScreen({ words, onContinue }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>QAYTA KO'RISH</p>
      <h1 style={{ ...styles.title, fontSize: 24 }}>Xato qilingan so'zlar</h1>
      <p style={styles.subtitle}>Bu so'zlarga yana bir bor ko'z tashlab chiqing</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, overflowY: "auto" }}>
        {words.map((w, i) => (
          <div key={i} style={styles.reviewRow}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#F6EFDF", fontFamily: "'Fraunces', serif", fontSize: 15 }}>{w.en}</span>
              <span style={{ color: "#C89B4A", fontSize: 12 }}>{w.uz}</span>
            </div>
            <SpeakerButton text={w.en} style={{ position: "static" }} />
          </div>
        ))}
      </div>
      <button style={styles.primaryBtn} onClick={onContinue}>Davom etish</button>
    </div>
  );
}

function TaskScreen({ task, words, onDone }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>IELTS VAZIFA</p>
      <h2 style={{ ...styles.title, fontSize: 20 }}>{task.en}</h2>
      <p style={styles.subtitle}>{task.uz}</p>
      <p style={{ color: "#9FADC9", fontSize: 13, marginTop: 8 }}>Javobingizda quyidagi so'zlardan kamida 3 tasini ishlating:</p>
      <div style={styles.wordPreview}>
        {words.map((w, i) => (<div key={i} style={styles.previewChip}>{w.en}</div>))}
      </div>
      <p style={{ color: "#7C8CAD", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", marginTop: 14 }}>Javobingizni qog'ozga yoki eslatmaga yozing (2-3 daqiqa), keyin davom eting.</p>
      <button style={styles.primaryBtn} onClick={onDone}>Yozib bo'ldim, davom etish</button>
    </div>
  );
}

function ResultScreen({ score, total, topic, hasNext, onContinue, onHome }) {
  return (
    <div style={{ ...styles.screen, alignItems: "center", textAlign: "center" }}>
      <StampIcon size={110} />
      <h1 style={{ ...styles.title, marginTop: 16 }}>{score} / {total} to'g'ri</h1>
      <p style={styles.subtitle}>"{topic}" darsi yakunlandi</p>
      {hasNext ? (
        <button style={styles.primaryBtn} onClick={onContinue}>Keyingi darsga o'tish</button>
      ) : (
        <p style={{ color: "#C89B4A", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, marginTop: 12 }}>Bu bosqichdagi barcha darslar tugadi!</p>
      )}
      <button style={styles.secondaryBtn} onClick={onHome}>Bosh sahifaga</button>
    </div>
  );
}

function LeaderboardScreen({ loading, entries, myName, onBack }) {
  return (
    <div style={styles.screen}>
      <p style={styles.eyebrow}>REYTING</p>
      <h1 style={{ ...styles.title, fontSize: 26 }}>Eng faol o'quvchilar</h1>
      <p style={styles.subtitle}>Bu reyting barcha foydalanuvchilarga ko'rinadi</p>
      {loading ? (
        <p style={{ color: "#9FADC9" }}>Yuklanmoqda...</p>
      ) : entries.length === 0 ? (
        <p style={{ color: "#9FADC9" }}>Hali hech kim dars tugatmagan — birinchi bo'ling!</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, overflowY: "auto" }}>
          {entries.map((e, i) => (
            <div key={i} style={{ ...styles.reviewRow, background: e.name === myName ? "#2C3E63" : "#1F3150" }}>
              <span style={{ color: "#F6EFDF", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>#{i + 1} {e.name}{e.name === myName ? " (siz)" : ""}</span>
              <span style={{ color: "#C89B4A", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>{e.total} dars</span>
            </div>
          ))}
        </div>
      )}
      <button style={styles.secondaryBtn} onClick={onBack}>Orqaga</button>
    </div>
  );
}

const fontImports = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap');
* { box-sizing: border-box; }
`;

const styles = {
  appShell: { minHeight: "100vh", background: "#0E1830", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'IBM Plex Sans', sans-serif" },
  phone: { width: 380, maxWidth: "100%", minHeight: 640, background: "#152238", borderRadius: 28, padding: "20px 22px 26px", boxShadow: "0 30px 60px rgba(0,0,0,0.45)", border: "1px solid #26375C", display: "flex", flexDirection: "column" },
  statusRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 },
  brand: { color: "#C89B4A", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: 2 },
  streakBadge: { color: "#F6EFDF", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, background: "#1F3150", padding: "4px 10px", borderRadius: 20 },
  screen: { flex: 1, display: "flex", flexDirection: "column", gap: 10 },
  eyebrow: { color: "#7C8CAD", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: 2, margin: 0 },
  title: { color: "#F6EFDF", fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 30, margin: "4px 0 0", lineHeight: 1.15 },
  subtitle: { color: "#9FADC9", fontSize: 14, margin: "2px 0 14px" },
  textInput: { background: "#1F3150", border: "1px solid #2C3E63", borderRadius: 14, padding: "14px 16px", color: "#F6EFDF", fontSize: 15, fontFamily: "'IBM Plex Sans', sans-serif", marginBottom: 12, outline: "none" },
  statsRow: { display: "flex", gap: 10, marginBottom: 16 },
  statBox: { flex: 1, background: "#1F3150", borderRadius: 14, padding: "12px 14px", display: "flex", flexDirection: "column" },
  statNum: { color: "#C89B4A", fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 600 },
  statLabel: { color: "#7C8CAD", fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" },
  wordPreview: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 },
  previewChip: { background: "#1F3150", color: "#F6EFDF", padding: "6px 12px", borderRadius: 20, fontSize: 13, fontFamily: "'IBM Plex Mono', monospace" },
  doneRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 },
  primaryBtn: { marginTop: "auto", background: "#C89B4A", color: "#152238", border: "none", borderRadius: 14, padding: "16px 20px", fontSize: 15, fontWeight: 600, fontFamily: "'IBM Plex Sans', sans-serif", cursor: "pointer" },
  secondaryBtn: { marginTop: 10, background: "transparent", color: "#9FADC9", border: "1px solid #2C3E63", borderRadius: 14, padding: "14px 20px", fontSize: 14, fontFamily: "'IBM Plex Sans', sans-serif", cursor: "pointer" },
  passportStrip: { display: "flex", gap: 8, justifyContent: "center", marginTop: 16 },
  strampDot: { width: 10, height: 10, borderRadius: "50%", border: "1.5px solid" },
  trackCard: { textAlign: "left", background: "#1F3150", border: "1px solid #2C3E63", borderRadius: 16, padding: "18px 18px", marginTop: 14, cursor: "pointer", display: "flex", flexDirection: "column", gap: 6 },
  trackCardTitle: { color: "#F6EFDF", fontFamily: "'Fraunces', serif", fontSize: 19, fontWeight: 600 },
  trackCardDesc: { color: "#9FADC9", fontSize: 13 },
  cardArea: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", perspective: 1200, cursor: "pointer", minHeight: 320 },
  flashcard: { position: "relative", width: "100%", height: 320, transformStyle: "preserve-3d", transition: "transform 0.5s" },
  cardFace: { position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" },
  cardFront: { background: "#F6EFDF" },
  cardBack: { background: "#F6EFDF", transform: "rotateY(180deg)" },
  wordEn: { fontFamily: "'Fraunces', serif", fontWeight: 600, color: "#152238" },
  wordRow: { display: "flex", alignItems: "center", gap: 10 },
  pronText: { marginTop: 6, fontSize: 15, color: "#5C6B8A", fontFamily: "'IBM Plex Mono', monospace" },
  speakerBtn: { background: "#1F3150", border: "none", borderRadius: "50%", width: 34, height: 34, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  tapHint: { marginTop: 12, fontSize: 12, color: "#7C8CAD", fontFamily: "'IBM Plex Mono', monospace" },
  wordUz: { fontFamily: "'Fraunces', serif", fontWeight: 600, color: "#C89B4A" },
  example: { marginTop: 14, fontSize: 14, color: "#152238", fontStyle: "italic" },
  exampleUz: { fontSize: 13, color: "#5C6B8A" },
  quizWord: { fontFamily: "'Fraunces', serif", color: "#F6EFDF", margin: "10px 0 0" },
  quizPrompt: { color: "#9FADC9", fontSize: 14, marginBottom: 10 },
  optionsCol: { display: "flex", flexDirection: "column", gap: 10, marginTop: 10 },
  optionBtn: { color: "#F6EFDF", border: "1px solid #2C3E63", borderRadius: 14, padding: "14px 16px", fontSize: 15, textAlign: "left", cursor: "pointer", transition: "background 0.3s" },
  reviewRow: { background: "#1F3150", borderRadius: 14, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" },
};
