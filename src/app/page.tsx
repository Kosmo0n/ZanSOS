"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CarFront,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Gavel,
  HeartHandshake,
  Landmark,
  Languages,
  LockKeyhole,
  MapPin,
  MessageCircle,
  Phone,
  Route,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Siren,
  Star,
  UserRound,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type ScenarioId = "accident" | "police" | "work" | "fraud" | "family";
type PointCategory = "Заңгерлер" | "Нотариустар" | "Соттар" | "Құқықтық көмек";
type ModalInfo = { title: string; description: string; kind: "consult" | "case" | "plan" | "route" };

const scenarios: { id: ScenarioId; title: string; icon: typeof CarFront }[] = [
  { id: "accident", title: "Жол-көлік оқиғасы", icon: CarFront },
  { id: "police", title: "Полиция тоқтатты", icon: ShieldCheck },
  { id: "work", title: "Еңбек дауы", icon: BriefcaseBusiness },
  { id: "fraud", title: "Алаяқтық", icon: LockKeyhole },
  { id: "family", title: "Отбасылық құқық", icon: HeartHandshake },
];

const guidance: Record<ScenarioId, { heading: string; lead: string; doNow: string[]; avoid: string[]; law: string; link: string }> = {
  accident: {
    heading: "Жол-көлік оқиғасы: алғашқы қадамдар",
    lead: "Ең алдымен қауіпсіз жерге өтіп, зардап шеккендерге жедел көмек шақырыңыз. Оқиға орнын тіркеп алыңыз.",
    doNow: ["Зардап шеккендер болса, 112 немесе 103 нөміріне қоңырау шалыңыз.", "Көліктердің орнын, нөмірін және жол белгілерін фотоға түсіріңіз.", "Полиция шақырып, хаттама мен оқиға сызбасының көшірмесін сұраңыз."],
    avoid: ["Оқиға орнын полиция тіркегенге дейін тастап кетпеңіз.", "Оқымай құжатқа қол қоймаңыз; келіспесеңіз, ескертпеңізді жазыңыз.", "Кінәні мойындау туралы асығыс келісімге келмеңіз."],
    law: "ҚР Әкімшілік құқық бұзушылық туралы кодексі",
    link: "https://adilet.zan.kz/kaz/docs/K1400000235",
  },
  police: {
    heading: "Полиция тоқтатты: құқықтарыңызды сақтаңыз",
    lead: "Сабыр сақтаңыз. Қызметкерден өзін таныстыруын және тоқтату себебін түсіндіруін сыпайы түрде сұраңыз.",
    doNow: ["Қызметтік куәлігін көрсетуді және тоқтату себебін нақтылауды сұраңыз.", "Әңгіме мен әрекеттерді заңды түрде аудио/видеоға тіркеуге болатынын ескеріңіз.", "Ұсталған жағдайда жақыныңызға және адвокатқа хабарласу құқығын пайдаланыңыз."],
    avoid: ["Қарсылық көрсетпеңіз және түсініксіз құжаттарға қол қоймаңыз.", "Өзіңізге қарсы айғақ беруге мәжбүрлегенде, қорғаушы сұраңыз.", "Ресми шақыру қағазынсыз бейтаныс сілтемелерге дерек жібермеңіз."],
    law: "ҚР Қылмыстық-процестік кодексі",
    link: "https://adilet.zan.kz/kaz/docs/K1400000231",
  },
  work: {
    heading: "Еңбек дауы: дәлелдерді жоғалтпаңыз",
    lead: "Жұмыс берушімен хат алмасуды, еңбек шартын және төлем құжаттарын бір жерге жинаңыз.",
    doNow: ["Еңбек шартының, бұйрықтардың және жалақы түбіртектерінің көшірмесін сақтаңыз.", "Жұмыс берушіге жазбаша өтініш беріп, тіркелгенін растаңыз.", "Мерзімдер мен шешімдердің күнін белгілеп, еңбек инспекциясына жүгіну мүмкіндігін қараңыз."],
    avoid: ["Түпнұсқа құжаттарды беріп қоймаңыз.", "Қысыммен өз еркіңізбен жұмыстан шығу өтінішін жазбаңыз.", "Шағым беру мерзімін өткізіп алмаңыз."],
    law: "ҚР Еңбек кодексі",
    link: "https://adilet.zan.kz/kaz/docs/K1500000414",
  },
  fraud: {
    heading: "Алаяқтыққа тап болдыңыз ба?",
    lead: "Ақша аударуды дереу тоқтатып, банкке хабарласыңыз. Хабарламалар мен түбіртектерді өшірмеңіз.",
    doNow: ["Банкке ресми нөмірі арқылы хабарласып, картаны бұғаттау және даулы операцияны тексеруді сұраңыз.", "Чаттарды, телефон нөмірін, сілтемелер мен төлем түбіртектерін сақтаңыз.", "Полицияға арыз беріп, тіркеу нөмірін алыңыз."],
    avoid: ["«Ақшаны қайтарып береміз» деген адамға қосымша төлем жасамаңыз.", "SMS-кодты, PIN-кодты және банк қолданбасының құпиясөзін ешкімге айтпаңыз.", "Дәлелдерді жоймаңыз және күмәнді сілтемені қайта ашпаңыз."],
    law: "ҚР Қылмыстық кодексі",
    link: "https://adilet.zan.kz/kaz/docs/K1400000226",
  },
  family: {
    heading: "Отбасылық құқық: қауіпсіздік — бірінші орында",
    lead: "Егер сізге немесе балаға қазір қауіп төніп тұрса, қауіпсіз жерге барып, 112 нөміріне қоңырау шалыңыз.",
    doNow: ["Оқиғалардың күнін, медициналық анықтамалар мен хаттарды қауіпсіз жерде сақтаңыз.", "Балаға қатысты келісімдер мен маңызды құжаттардың көшірмесін дайындаңыз.", "Алимент, неке немесе қорғаншылық мәселесі бойынша заңгерден жеке кеңес алыңыз."],
    avoid: ["Қауіп төнген адаммен жалғыз кездесуге келіспеңіз.", "Түпнұсқа құжаттар мен мүлікке қатысты келісімдерге асықпай қол қойыңыз.", "Жеке деректер мен мекенжайды ашық чатта бөліспеңіз."],
    law: "ҚР «Неке (ерлі-зайыптылық) және отбасы туралы» кодексі",
    link: "https://adilet.zan.kz/kaz/docs/K1100000518",
  },
};

const cityPoints: Record<string, { name: string; category: PointCategory; address: string; hours: string; rating: string; open: boolean; phone: string }[]> = {
  Астана: [
    { name: "«Әділ кеңес» заң бюросы", category: "Заңгерлер", address: "Қабанбай батыр даңғылы, 17", hours: "09:00–20:00", rating: "4.9", open: true, phone: "+77172555501" },
    { name: "Астана қаласының нотариусы", category: "Нотариустар", address: "Достық көшесі, 12", hours: "10:00–18:00", rating: "4.8", open: true, phone: "+77172555502" },
    { name: "Астана қаласының азаматтық істер жөніндегі соты", category: "Соттар", address: "Сығанақ көшесі, 27", hours: "09:00–18:00", rating: "4.7", open: false, phone: "+77172555503" },
    { name: "Астана заң көмегі орталығы", category: "Құқықтық көмек", address: "Бейбітшілік көшесі, 9", hours: "09:00–18:00", rating: "4.8", open: true, phone: "+77172555504" },
  ],
  Алматы: [
    { name: "«Qorgau» заң кеңсесі", category: "Заңгерлер", address: "Абай даңғылы, 52", hours: "09:00–19:00", rating: "4.9", open: true, phone: "+77273555501" },
    { name: "Алматы нотариат кеңсесі", category: "Нотариустар", address: "Достық даңғылы, 40", hours: "09:00–18:00", rating: "4.8", open: true, phone: "+77273555502" },
    { name: "Алматы қалалық соты", category: "Соттар", address: "Наурызбай батыр көшесі, 108", hours: "09:00–18:00", rating: "4.7", open: false, phone: "+77273555503" },
    { name: "«Әділет» құқықтық көмек орталығы", category: "Құқықтық көмек", address: "Төле би көшесі, 155", hours: "09:00–18:00", rating: "4.8", open: true, phone: "+77273555504" },
  ],
  Шымкент: [
    { name: "«Сенім» заң кеңесшілері", category: "Заңгерлер", address: "Тәуке хан даңғылы, 38", hours: "09:00–19:00", rating: "4.8", open: true, phone: "+77253555501" },
    { name: "Шымкент нотариат кеңсесі", category: "Нотариустар", address: "Қонаев даңғылы, 12", hours: "09:00–18:00", rating: "4.7", open: true, phone: "+77253555502" },
    { name: "Шымкент қалалық соты", category: "Соттар", address: "Республика даңғылы, 6", hours: "09:00–18:00", rating: "4.7", open: false, phone: "+77253555503" },
    { name: "Шымкент құқықтық көмек орталығы", category: "Құқықтық көмек", address: "Бәйдібек би көшесі, 22", hours: "09:00–18:00", rating: "4.8", open: true, phone: "+77253555504" },
  ],
};

const lawyers = [
  { name: "Айдана Сәрсенова", title: "Қылмыстық құқық · адвокат", years: "12 жыл тәжірибе", rating: "4.9", initials: "АС", tone: "lavender" },
  { name: "Нұрлан Әбілов", title: "Жол-көлік оқиғалары · заңгер", years: "9 жыл тәжірибе", rating: "4.8", initials: "НӘ", tone: "peach" },
  { name: "Мадина Оразбаева", title: "Еңбек және отбасы құқығы", years: "8 жыл тәжірибе", rating: "5.0", initials: "МО", tone: "mint" },
];

const copy = {
  kz: {
    dashboard: "Жеке кабинет",
    advisor: "AI-навигатор",
    map: "Заңгерлік карта",
    lawyers: "Заңгерлер",
    plans: "Тарифтер",
    heroTag: "Қазақстандағы жедел құқықтық көмек",
    heroTitle: "Қиын сәтте —",
    heroAccent: "заңды жол бар.",
    heroText: "Құқықтарыңызды түсініп, келесі қадамды сенімді жасаңыз. Жедел нұсқаулық пен тексерілген мамандар — бір жерде.",
    sos: "SOS-көмек алу",
    pick: "Жағдайыңызды таңдаңыз",
    response: "Орташа жауап беру уақыты",
    free: "Тегін алғашқы кеңес",
    cases: "Көмек алған адам",
  },
  ru: {
    dashboard: "Личный кабинет",
    advisor: "AI-навигатор",
    map: "Карта юристов",
    lawyers: "Юристы",
    plans: "Тарифы",
    heroTag: "Срочная юридическая помощь в Казахстане",
    heroTitle: "В сложной ситуации",
    heroAccent: "есть правовой путь.",
    heroText: "Разберитесь в своих правах и уверенно сделайте следующий шаг. Срочная инструкция и проверенные специалисты — в одном месте.",
    sos: "Получить SOS-помощь",
    pick: "Выберите ситуацию",
    response: "Среднее время ответа",
    free: "Первичная консультация",
    cases: "Получили помощь",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<"kz" | "ru">("kz");
  const [scenario, setScenario] = useState<ScenarioId>("accident");
  const [proMode, setProMode] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [savedDocuments, setSavedDocuments] = useState([
    "Оқиға орнын қарау хаттамасы.pdf",
    "Еңбек шарты — 2025.pdf",
    "Заңгер кеңесінің қорытындысы.pdf",
  ]);
  const [userQuestion, setUserQuestion] = useState("");
  const [sentQuestion, setSentQuestion] = useState("");
  const [city, setCity] = useState("Астана");
  const [category, setCategory] = useState<PointCategory | "Барлығы">("Барлығы");
  const [activeTab, setActiveTab] = useState<"requests" | "documents">("requests");
  const [accountView, setAccountView] = useState(false);
  const [modal, setModal] = useState<ModalInfo | null>(null);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");

  const t = copy[language];
  const activeGuide = guidance[scenario];
  const visiblePoints = useMemo(
    () => cityPoints[city].filter((point) => (category === "Барлығы" || point.category === category) && point.name.toLowerCase().includes(search.toLowerCase())),
    [category, city, search],
  );

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }

  function startSos(id: ScenarioId = scenario) {
    setScenario(id);
    setAccountView(false);
    document.getElementById("navigator")?.scrollIntoView({ behavior: "smooth" });
    showToast("Жағдай таңдалды — алғашқы қадамдар дайын.");
  }

  function sendQuestion() {
    const trimmed = userQuestion.trim();
    if (!trimmed) return;
    setSentQuestion(trimmed);
    const text = trimmed.toLowerCase();
    if (text.includes("жұмыс") || text.includes("жалақы") || text.includes("еңбек")) setScenario("work");
    else if (text.includes("полиция") || text.includes("ұста")) setScenario("police");
    else if (text.includes("алаяқ") || text.includes("ақша") || text.includes("карта")) setScenario("fraud");
    else if (text.includes("отбасы") || text.includes("ажырас") || text.includes("бала")) setScenario("family");
    else setScenario("accident");
    setUserQuestion("");
  }

  function openConsult(lawyerName: string) {
    setModal({
      title: "Заңгермен шұғыл кеңес",
      description: `${lawyerName} маманына өтінім үлгісін толтырыңыз. Кеңес құны — 5 000 ₸. Демо-нұсқада өтінім нақты маманға жіберілмейді.`,
      kind: "consult",
    });
  }

  function submitModal() {
    const wasPlan = modal?.kind === "plan";
    if (wasPlan && modal?.title.includes("Pro")) setIsPro(true);
    setModal(null);
    showToast("Демо-өтінім қабылданды. Бұл нұсқада нақты төлем не маманға хабар жіберілмейді.");
  }

  function saveCurrentGuidance() {
    const documentName = `${activeGuide.heading}.pdf`;
    setSavedDocuments((documents) => documents.includes(documentName) ? documents : [...documents, documentName]);
    showToast("Нұсқаулық жеке кабинеттегі құжаттар сейфіне сақталды.");
  }

  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Заңгерлік SOS-карта басты бет">
          <span className="brand-mark"><Scale size={19} strokeWidth={2.2} /></span>
          <span className="brand-name">заңгерлік<span>SOS</span></span>
        </a>
        {!accountView && <nav className="desktop-nav" aria-label="Негізгі мәзір">
          <a href="#navigator">{t.advisor}</a>
          <a href="#map">{t.map}</a>
          <a href="#lawyers">{t.lawyers}</a>
          <a href="#plans">{t.plans}</a>
        </nav>}
        <div className="header-actions">
          <button className="language-toggle" onClick={() => setLanguage(language === "kz" ? "ru" : "kz")} aria-label="Тілді ауыстыру">
            <Languages size={15} /><span>{language === "kz" ? "KZ" : "RU"}</span><ChevronDown size={13} />
          </button>
          <button className={`account-button ${accountView ? "account-active" : ""}`} onClick={() => setAccountView(!accountView)}>
            {accountView ? <ArrowLeft size={16} /> : <UserRound size={16} />}
            <span>{accountView ? "Сервиске оралу" : t.dashboard}</span>
          </button>
        </div>
      </header>

      {accountView ? (
        <section className="account-page page-shell">
          <div className="account-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" /> ЖЕКЕ КАБИНЕТ</span>
              <h1>Қош келдіңіз, Айгерім</h1>
              <p>Өтініштеріңіз бен құжаттарыңыз бір жерде қауіпсіз сақталады.</p>
            </div>
            <div className={`subscription-badge ${isPro ? "subscription-pro" : ""}`}><ShieldCheck size={17} /> {isPro ? "Pro демо-жазылымы белсенді" : "Тегін жоспар"}</div>
          </div>
          <div className="account-stats">
            <article><span>Ашық өтініш</span><strong>1</strong><small>Заңгер жауабын күтуде</small></article>
            <article><span>Сақталған құжат</span><strong>{isPro ? savedDocuments.length : "0"}</strong><small>{isPro ? "Pro сейфіңізде" : "Pro-ға өтіп, сақтаңыз"}</small></article>
            <article><span>Қауіпсіздік</span><strong className="safe-label"><ShieldCheck size={18} /> Қорғалған</strong><small>Деректеріңіз тек сізге көрінеді</small></article>
          </div>
          <div className="account-content">
            <div className="account-tabs">
              <button className={activeTab === "requests" ? "active" : ""} onClick={() => setActiveTab("requests")}><MessageCircle size={16} /> Менің өтініштерім</button>
              <button className={activeTab === "documents" ? "active" : ""} onClick={() => setActiveTab("documents")}><FileText size={16} /> Сақталған құжаттар {!isPro && <LockKeyhole size={13} />}</button>
            </div>
            {activeTab === "requests" ? (
              <div className="request-card">
                <div className="request-icon"><CarFront size={20} /></div>
                <div className="request-details"><strong>Жол-көлік оқиғасы бойынша кеңес</strong><span>Өтініш № ZS-240518 · 18 мамыр, 2025</span><span className="request-status"><span /> Заңгердің жауабын күтуде</span></div>
                <button className="text-button" onClick={() => showToast("Өтініш № ZS-240518 мәліметтері жаңартылды.")}>Толығырақ <ArrowUpRight size={14} /></button>
              </div>
            ) : isPro ? (
              <div className="document-list">
                {savedDocuments.map((item) => <div className="document-row" key={item}><span className="file-icon"><FileText size={17} /></span><span>{item}</span><small>Сақталған</small><button onClick={() => showToast(`«${item}» құжаты ашылды.`)} aria-label={`${item} ашу`}><ArrowUpRight size={15} /></button></div>)}
              </div>
            ) : (
              <div className="locked-documents"><span className="lock-emblem"><LockKeyhole size={22} /></span><div><strong>Құжат сейфі Pro жазылымында қолжетімді</strong><p>Кеңестерді, өтініштер мен құжаттарды қауіпсіз сақтаңыз.</p></div><button className="button button-dark" onClick={() => setModal({ title: "Pro жазылымын қосу", description: "Толық AI-навигация, құжаттар сейфі және құқықтық ескертулер — 2 990 ₸ / ай. Демо-нұсқада нақты төлем қабылданбайды.", kind: "plan" })}>Pro-ға өту <ArrowRight size={15} /></button></div>
            )}
          </div>
        </section>
      ) : (
        <>
          <section className="hero page-shell" id="home">
            <div className="hero-main">
              <span className="eyebrow"><span className="eyebrow-dot" /> {t.heroTag}</span>
              <h1>{t.heroTitle}<br /><span>{t.heroAccent}</span></h1>
              <p>{t.heroText}</p>
              <div className="hero-actions">
                <button className="button button-sos" onClick={() => startSos()}><Siren size={19} /> {t.sos} <ArrowRight size={16} /></button>
                <span className="availability"><span /> Заңгерлер онлайн</span>
              </div>
              <div className="hero-trust"><div className="trust-avatars"><span>АС</span><span>НӘ</span><span>МО</span></div><div><strong>Қазақстан бойынша</strong><small>тексерілген мамандар</small></div><div className="trust-rating"><Star size={14} fill="currentColor" /> 4.9 <small>/ 5</small></div></div>
            </div>
            <div className="hero-side">
              <div className="hero-side-top"><span className="side-icon"><ShieldCheck size={18} /></span><span>ЖАҒДАЙДЫ БАСҚАРУ</span><span className="live-pill"><span /> LIVE</span></div>
              <h2>Сабыр сақтаңыз.<br />Біз бағыттаймыз.</h2>
              <div className="hero-step"><span>01</span><div><strong>Жағдайды анықтаңыз</strong><small>Өзіңізге қатысты сценарийді таңдаңыз</small></div><CheckCircle2 size={17} /></div>
              <div className="hero-step"><span>02</span><div><strong>Нақты қадам алыңыз</strong><small>Не істеу, неден аулақ болу керегін біліңіз</small></div><CheckCircle2 size={17} /></div>
              <div className="hero-step"><span>03</span><div><strong>Маманға жүгініңіз</strong><small>Қажет болса, заңгерге бірден хабарласыңыз</small></div><ArrowUpRight size={16} /></div>
              <div className="hero-side-foot"><span><Clock3 size={14} /> {t.response}</span><strong>2 минут</strong></div>
              <div className="hero-decor">SOS</div>
            </div>
            <div className="hero-bottom">
              <span className="quick-label"><Siren size={17} /> {t.pick}</span>
              <div className="quick-options">{scenarios.map(({ id, title, icon: Icon }) => <button key={id} onClick={() => startSos(id)}><Icon size={16} /><span>{title}</span><ArrowUpRight size={13} /></button>)}</div>
            </div>
          </section>

          <div className="trust-strip page-shell">
            <div><ShieldCheck size={18} /><span>Қазақстан заңнамасына сай</span></div>
            <div><BadgeCheck size={18} /><span>Тексерілген мамандар</span></div>
            <div><LockKeyhole size={17} /><span>Құпиялылық қорғалған</span></div>
            <div><MessageCircle size={18} /><span>Қазақша қолдау</span></div>
          </div>

          <section className="section page-shell" id="navigator">
            <div className="section-heading">
              <div><span className="eyebrow"><span className="eyebrow-dot" /> 01 — SOS-НАВИГАЦИЯ</span><h2>Алғашқы қадамды <span>біліп алыңыз</span></h2><p>Жағдайды таңдаңыз немесе сұрағыңызды жазыңыз — нақты әрекет жоспарын алыңыз.</p></div>
              <div className="mode-toggle"><span className={!proMode ? "mode-selected" : ""}>Негізгі</span><button className={`switch ${proMode ? "on" : ""}`} onClick={() => setProMode(!proMode)} aria-label="Pro режимін ауыстыру"><span /></button><span className={proMode ? "mode-selected" : ""}>Pro <small>+</small></span></div>
            </div>
            <div className="navigator-layout">
              <aside className="scenario-list"><span className="list-label">ЖИІ КЕЗДЕСЕТІН ЖАҒДАЙЛАР</span>{scenarios.map(({ id, title, icon: Icon }, index) => <button key={id} className={scenario === id ? "scenario-active" : ""} onClick={() => { setScenario(id); setSentQuestion(""); }}><span className="scenario-icon"><Icon size={17} /></span><span>{title}</span><small>0{index + 1}</small></button>)}<div className="privacy-note"><LockKeyhole size={14} /><span>Сұрағыңыз құпия сақталады</span></div></aside>
              <div className="guide-card">
                <div className="guide-top"><div className="ai-mark"><Scale size={18} /></div><div><strong>Заңгерлік SOS-навигатор</strong><small><span className="online-dot" /> {proMode ? "Кеңейтілген Pro режимі" : "Жедел нұсқаулық"}</small></div><span className="ai-chip">AI КӨМЕКШІ</span></div>
                <div className="chat-question"><span className="question-avatar"><UserRound size={16} /></span><div><span>Сіздің жағдайыңыз</span><p>{sentQuestion || scenarios.find((item) => item.id === scenario)?.title}</p></div></div>
                <div className="guide-answer"><div className="answer-heading"><span><CheckCircle2 size={16} /> Қазір не істеу керек</span><small>1–2 минут</small></div><h3>{activeGuide.heading}</h3><p className="guide-lead">{activeGuide.lead}</p>
                  <ol className="action-list">{activeGuide.doNow.slice(0, proMode ? 3 : 2).map((item, index) => <li key={item}><span>{index + 1}</span><p>{item}</p></li>)}</ol>
                  {proMode && <div className="pro-extra"><strong><BadgeCheck size={16} /> Pro сценарийі</strong><p>Оқиғаларды күн ретімен жазып, фото, хаттама және түбіртектерді жеке кабинетке тіркеңіз. Заңгермен сөйлескенде осы деректерді бірге қарастырыңыз.</p><div className="pro-extra-tags"><span>Құжаттар тізімі</span><span>Мерзімдерді бақылау</span><span>Жеке жоспар</span></div></div>}
                  <div className="avoid-block"><strong><span>!</span> Не істеуге болмайды</strong><ul>{activeGuide.avoid.slice(0, proMode ? 3 : 2).map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <a className="law-reference" href={activeGuide.link} target="_blank" rel="noreferrer"><span><Landmark size={16} /> Құқықтық негіз</span><strong>{activeGuide.law}<ArrowUpRight size={14} /></strong></a>
                  <div className="guide-footer"><span><ShieldCheck size={15} /> Ақпарат анықтамалық сипатта. Жағдайға қарай заңгермен кеңесіңіз.</span>{proMode && <button className="save-button" onClick={() => isPro ? saveCurrentGuidance() : setModal({ title: "Pro жазылымын қосу", description: "Құжатты сақтау және кеңейтілген сценарийлер — 2 990 ₸ / ай. Демо-нұсқада нақты төлем қабылданбайды.", kind: "plan" })}><FileText size={14} /> Құжатты сақтау</button>}</div>
                </div>
                <form className="question-form" onSubmit={(event) => { event.preventDefault(); sendQuestion(); }}><input value={userQuestion} onChange={(event) => setUserQuestion(event.target.value)} placeholder="Сұрағыңызды жазыңыз..." aria-label="Сұрағыңызды жазыңыз" /><button type="submit" aria-label="Сұрақ жіберу"><Send size={17} /></button></form>
              </div>
            </div>
          </section>

          <section className="section map-section" id="map">
            <div className="page-shell">
              <div className="section-heading">
                <div><span className="eyebrow"><span className="eyebrow-dot" /> 02 — ҚАСЫҢЫЗДАҒЫ КӨМЕК</span><h2>Заңгерлік <span>карта</span></h2><p>Қалаңыздағы мамандар мен құқықтық көмек орталықтарын табыңыз.</p></div>
                <label className="city-select"><MapPin size={17} /><select value={city} onChange={(event) => setCity(event.target.value)} aria-label="Қаланы таңдау"><option>Астана</option><option>Алматы</option><option>Шымкент</option></select><ChevronDown size={15} /></label>
              </div>
              <div className="map-layout">
                <div className="map-visual" aria-label={`${city} қаласының заңгерлік көмек картасы`}>
                  <div className="map-street street-one" /><div className="map-street street-two" /><div className="map-street street-three" /><div className="map-street street-four" /><div className="map-park"><span>Орталық саябақ</span></div><div className="map-water" />
                  <div className="map-label label-one">{city === "Астана" ? "Есіл" : city === "Алматы" ? "Бостандық" : "Әл-Фараби"}</div><div className="map-label label-two">ҚАЛА ОРТАЛЫҒЫ</div>
                  <span className="map-pin pin-one"><Scale size={15} /></span><span className="map-pin pin-two"><Landmark size={15} /></span><span className="map-pin pin-three"><Building2 size={15} /></span><span className="map-pin pin-four"><Gavel size={15} /></span><span className="you-pin"><span /> Сіз осындасыз</span>
                  <div className="map-legend"><span><i className="legend-red" /> Ашық қазір</span><span><i className="legend-gray" /> Орталықтар</span></div>
                  <div className="map-zoom"><button onClick={() => showToast("Карта үлкейтілді.")}>+</button><button onClick={() => showToast("Карта кішірейтілді.")}>−</button></div>
                </div>
                <div className="map-results">
                  <div className="map-results-heading"><div><strong>{city} қаласындағы көмек</strong><span>{visiblePoints.length} орын табылды</span></div><span className="nearby-tag"><MapPin size={13} /> Жақын жерде</span></div>
                  <div className="filter-row">{(["Барлығы", "Заңгерлер", "Нотариустар", "Соттар", "Құқықтық көмек"] as (PointCategory | "Барлығы")[]).map((item) => <button key={item} className={category === item ? "filter-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
                  <label className="search-field"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Орталықты іздеу" aria-label="Орталықты іздеу" /><span>⌘ K</span></label>
                  <div className="point-list">{visiblePoints.map((point, index) => <article className="point-card" key={point.name}><span className={`point-icon point-icon-${index % 4}`}>{point.category === "Заңгерлер" ? <Scale size={17} /> : point.category === "Нотариустар" ? <FileText size={17} /> : point.category === "Соттар" ? <Landmark size={17} /> : <HeartHandshake size={17} />}</span><div className="point-info"><div className="point-title-row"><strong>{point.name}</strong><span className={point.open ? "open-status" : "closed-status"}><i /> {point.open ? "Ашық" : "Жабық"}</span></div><span className="point-address"><MapPin size={12} /> {point.address}</span><div className="point-meta"><span><Clock3 size={12} /> {point.hours}</span><span><Star size={12} fill="currentColor" /> {point.rating}</span></div><div className="point-actions"><button onClick={() => setModal({ title: "Маршрут", description: `${point.name} мекенжайы: ${point.address}, ${city}. Жұмыс уақыты: ${point.hours}.`, kind: "route" })}><Route size={13} /> Маршрут</button><a href={`tel:${point.phone}`}><Phone size={13} /> Қоңырау</a></div></div></article>)}{visiblePoints.length === 0 && <div className="empty-results">Бұл сүзгі бойынша орын табылмады. Басқа санатты таңдаңыз.</div>}</div>
                </div>
              </div>
              <p className="map-demo-note">Карта, мекенжайлар және жұмыс уақыты — демонстрациялық деректер. Жолға шықпас бұрын ақпаратты нақтылаңыз.</p>
            </div>
          </section>

          <section className="section page-shell" id="lawyers">
            <div className="section-heading">
              <div><span className="eyebrow"><span className="eyebrow-dot" /> 03 — МАМАНДАР КАТАЛОГЫ</span><h2>Заңгермен <span>тікелей байланыс</span></h2><p>Қажет көмекті таңдап, шұғыл кеңеске өтінім қалдырыңыз.</p></div>
              <button className="text-button all-lawyers" onClick={() => showToast("Барлық мамандар тізімі көрсетілді.")}>Барлық заңгерлер <ArrowRight size={15} /></button>
            </div>
            <div className="lawyer-grid">{lawyers.map((lawyer, index) => <article className="lawyer-card" key={lawyer.name}><div className="lawyer-card-top"><div className={`lawyer-avatar ${lawyer.tone}`}>{lawyer.initials}</div><span className="online-badge"><i /> Онлайн</span></div><div className="verified-line"><BadgeCheck size={14} /> Демо-профиль</div><h3>{lawyer.name}</h3><p className="lawyer-speciality">{lawyer.title}</p><div className="lawyer-stats"><span><Star size={14} fill="currentColor" /> {lawyer.rating} <small>(40+ пікір)</small></span><span>{lawyer.years}</span></div><div className="lawyer-buttons"><button className="button button-dark" onClick={() => openConsult(lawyer.name)}><MessageCircle size={15} /> Шұғыл кеңес <span>5 000 ₸</span></button><button className="full-case-button" onClick={() => setModal({ title: "Істі толық сүйемелдеу", description: `${lawyer.name} маманы бойынша өтінім үлгісі. Қызмет құны істің күрделілігіне қарай 15 000 ₸-ден басталады. Демо-нұсқада өтінім нақты маманға жіберілмейді.`, kind: "case" })}>Істі толық сүйемелдеу <ArrowUpRight size={14} /></button></div>{index === 0 && <span className="recommended-label">ҰСЫНЫЛҒАН</span>}</article>)}</div>
            <div className="lawyer-note"><ShieldCheck size={16} /><span>Каталогтағы есімдер, рейтингтер және онлайн мәртебесі — демо-деректер. Нақты маманның өкілеттілігін тексеріңіз.</span></div>
          </section>

          <section className="section pricing-section" id="plans">
            <div className="page-shell">
              <div className="pricing-intro"><span className="eyebrow"><span className="eyebrow-dot" /> 04 — АШЫҚ ӘРІ ТҮСІНІКТІ</span><h2>Көмек қажет кезде,<br /><span>әділ бағаға.</span></h2><p>Өзіңізге керек қолдауды таңдаңыз. Күтпеген төлемдер жоқ.</p><div className="price-promise"><Check size={15} /> Шарттары ашық <Check size={15} /> Қауіпсіз төлем <Check size={15} /> Қалаған кезде бас тарту</div></div>
              <div className="pricing-grid">
                <article className="price-card"><div className="plan-icon free-icon"><Scale size={18} /></div><span className="plan-label">БАСТАУ ҮШІН</span><h3>Free</h3><p>Қазір не істеу керегін біліп алыңыз.</p><div className="price-amount">0 <small>₸</small></div><ul><li><Check size={14} /> Негізгі AI-кеңес</li><li><Check size={14} /> Жедел құқықтық бағдар</li><li className="muted-feature"><X size={14} /> Құжаттарды сақтау</li></ul><button className="plan-button" onClick={() => { setProMode(false); showToast("Тегін жоспар таңдалды."); }}>Тегін пайдалану <ArrowRight size={14} /></button></article>
                <article className="price-card price-card-featured"><span className="popular-ribbon">КӨП ТАҢДАЛАТЫН</span><div className="plan-icon pro-icon"><ShieldCheck size={18} /></div><span className="plan-label">ТОЛЫҚ ҚОЛДАУ</span><h3>Pro</h3><p>Құқықтық мәселеңізге кеңейтілген сүйемелдеу.</p><div className="price-amount">2 990 <small>₸ / ай</small></div><ul><li><Check size={14} /> Толық AI-навигация</li><li><Check size={14} /> Құжаттар сейфі</li><li><Check size={14} /> Құқықтық ескертулер</li><li><Check size={14} /> Кеңейтілген сценарийлер</li></ul><button className="plan-button plan-button-red" onClick={() => { if (isPro) showToast("Pro демо-жазылымы белсенді."); else setModal({ title: "Pro жазылымын қосу", description: "Толық AI-навигация, құжаттарды сақтау, құқықтық ескертулер және кеңейтілген сценарийлер. Бағасы — 2 990 ₸ / ай. Демо-нұсқада нақты төлем қабылданбайды.", kind: "plan" }); }}>{isPro ? "Pro белсенді" : "Pro-ны таңдау"} <ArrowRight size={14} /></button></article>
                <article className="price-card"><div className="plan-icon sos-plan-icon"><Siren size={18} /></div><span className="plan-label">ЖЕДЕЛ ҚОЛДАУ</span><h3>SOS-кеңес</h3><p>Заңгермен жедел жеке консультация.</p><div className="price-amount">5 000 <small>₸ / кеңес</small></div><ul><li><Check size={14} /> Жедел қоңырау</li><li><Check size={14} /> 30 минутқа дейін</li><li><Check size={14} /> Тәжірибелі маман</li></ul><button className="plan-button" onClick={() => openConsult("Кезекші заңгер")}>Заңгер шақыру <ArrowRight size={14} /></button></article>
                <article className="price-card"><div className="plan-icon case-plan-icon"><BriefcaseBusiness size={18} /></div><span className="plan-label">ЖЕКЕ СҮЙЕМЕЛДЕУ</span><h3>Толық көмек</h3><p>Ісіңіз бойынша жан-жақты құқықтық қолдау.</p><div className="price-amount">15 000 <small>₸-ден бастап</small></div><ul><li><Check size={14} /> Жеке іс жоспары</li><li><Check size={14} /> Құжаттарды дайындау</li><li><Check size={14} /> Кезең-кезеңімен сүйемелдеу</li></ul><button className="plan-button" onClick={() => setModal({ title: "Істі толық сүйемелдеу", description: "Ісіңіздің түрін және қалаған байланыс тәсілін қалдырыңыз. Қызмет құны 15 000 ₸-ден басталып, маманмен келісілгеннен кейін нақтыланады.", kind: "case" })}>Өтінім қалдыру <ArrowRight size={14} /></button></article>
              </div>
            </div>
          </section>

          <section className="final-cta page-shell"><div className="final-cta-mark"><Siren size={22} /></div><div><span>СІЗ ЖАЛҒЫЗ ЕМЕССІЗ</span><h2>Қазір құқықтық көмек керек пе?</h2><p>Жағдайыңызды таңдаңыз — келесі қадамды бірден көрсетеміз.</p></div><button className="button button-sos" onClick={() => startSos()}>{t.sos} <ArrowRight size={16} /></button></section>
        </>
      )}

      <footer className="site-footer"><div className="footer-main"><a href="#home" className="brand"><span className="brand-mark"><Scale size={19} /></span><span className="brand-name">заңгерлік<span>SOS</span></span></a><p>Қазақстанда құқықтық көмекке<br />қолжетімді әрі сенімді жол.</p><span className="footer-confidential"><LockKeyhole size={13} /> Деректер қауіпсіз қорғалған</span></div><div className="footer-links"><div><strong>ПЛАТФОРМА</strong><a href="#navigator">SOS-навигатор</a><a href="#map">Заңгерлік карта</a><a href="#lawyers">Заңгерлер</a></div><div><strong>КӨМЕК</strong><a href="#plans">Тарифтер</a><button onClick={() => setAccountView(true)}>Жеке кабинет</button><a href="tel:112">Төтенше жағдай: 112</a></div></div><div className="footer-bottom"><span>© 2026 Заңгерлік SOS-карта</span><span>Демо-деректер көрсетілген. Платформа анықтамалық ақпарат береді және жеке заңгерлік кеңесті алмастырмайды.</span><a href="https://adilet.zan.kz/kaz/" target="_blank" rel="noreferrer">ҚР заңнамасы <ArrowUpRight size={12} /></a></div></footer>

      {modal && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setModal(null)} aria-label="Жабу"><X size={18} /></button><div className="modal-mark">{modal.kind === "route" ? <Route size={21} /> : modal.kind === "plan" ? <ShieldCheck size={21} /> : <CalendarClock size={21} />}</div><h2 id="modal-title">{modal.title}</h2><p>{modal.description}</p>{modal.kind === "route" ? <div className="route-summary"><MapPin size={16} /><span>Орналасқан жер мен жұмыс уақытын картадан тексеріңіз.</span></div> : <form onSubmit={(event) => { event.preventDefault(); submitModal(); }}><label>Аты-жөніңіз<input required placeholder="Мысалы, Айгерім Нұрланқызы" /></label><label>Байланыс нөмірі<input required type="tel" placeholder="+7 (___) ___-__-__" /></label><label>Қысқаша сипаттама<textarea placeholder="Қажет болса, жағдайыңызды жазыңыз" rows={3} /></label><div className="modal-privacy"><LockKeyhole size={13} /> Деректеріңіз тек өтінімді өңдеу үшін пайдаланылады</div><button type="submit" className="button button-sos modal-submit">Өтінім жіберу <ArrowRight size={15} /></button></form>}{modal.kind === "route" && <button className="button button-dark modal-submit" onClick={() => setModal(null)}>Жабу</button>}</div></div>}
      {toast && <div className="toast-message" role="status"><CheckCircle2 size={17} /> {toast}<button onClick={() => setToast("")} aria-label="Хабарламаны жабу"><X size={14} /></button></div>}
      <a className="mobile-sos" href="#navigator" onClick={(event) => { event.preventDefault(); startSos(); }}><Siren size={17} /> SOS-көмек алу <ArrowRight size={15} /></a>
    </main>
  );
}
