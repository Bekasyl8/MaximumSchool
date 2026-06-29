import React, { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// Maximum School — имиджевый лендинг (Шымкент)
// Двуязычный KZ / RU. Один файл, без внешних зависимостей.
// Фирменный цвет вытащен со скриншотов: глубокий бордово-красный.
// ─────────────────────────────────────────────────────────────

const C = {
  maroon: "#A8242A",      // фирменный красный из логотипа
  maroonDeep: "#7E1A1F",  // тёмный красный для крупных секций
  maroonInk: "#5C1116",   // самый тёмный красный фон (rewards/footer)
  red: "#C8252B",         // светлее для акцентных плашек
  gold: "#C9A227",        // основное металлическое золото
  goldLight: "#E8C766",   // светлый блик золота
  goldDeep: "#9A7B16",    // тень золота / золотой текст на белом
  cream: "#FBF7EF",       // тёплый кремовый фон с золотистым подтоном
  ink: "#1B1410",         // почти чёрный текст
  mute: "#6E6157",        // приглушённый текст
  line: "rgba(28,20,16,0.10)",
  goldLine: "rgba(201,162,39,0.30)", // тонкий золотой разделитель
  white: "#FFFFFF",
};
// металлический градиент золота (для чисел и featured-карточки)
const GOLD_GRAD = `linear-gradient(135deg, ${C.goldLight} 0%, ${C.gold} 48%, ${C.goldDeep} 100%)`;

const T = {
  kz: {
    nav: ["Неге біз?", "Бағдарлама", "Нәтижелер", "Ұстаздар", "Байланыс"],
    eyebrow: "ҰБТ · IELTS · МЕКТЕП · ШЫМКЕНТ",
    h1a: "130+ балл алу",
    h1b: "арман емес, мақсат!",
    lede: "10–11 сынып оқушыларына ҰБТ мен IELTS-ке жүйелі дайындық. Шетелдік тәжірибесі бар ұстаздар, менторлық жүйе және нақты нәтиже.",
    ctaPrimary: "Орынды брондау",
    ctaSecondary: "Тегін консультация",
    promo: "Алғашқы 50 оқушыға — 30 000 тг жеңілдік",
    statsTitle: "Біз санмен сөйлейміз",
    stats: [
      { n: "416", l: "түлек шығардық" },
      { n: "84", l: "мемлекеттік грант (2024–2025)" },
      { n: "90%", l: "нақты нәтиже" },
      { n: "2022", l: "жылдан бері" },
    ],
    whyTitle: "Неге Maximum School?",
    whySub: "Шымкенттегі ең нәтижелі офлайн мектеп",
    why: [
      { ic: "cap", t: "Мықты педагогикалық база", d: "Шетелдік тәжірибесі бар, «Болашақ» түлектері және Nazarbayev University магистрлері." },
      { ic: "chart", t: "Нәтижелі дайындық жүйесі", d: "ҰБТ саласында 10 жылдан астам тәжірибе. 84 түлек мемлекеттік грант иегері атанды." },
      { ic: "globe", t: "Халықаралық деңгей", d: "IELTS 8.5 деңгейіндегі ұстаз. Оқушыларымыз АҚШ университеттерінде білім алуда." },
      { ic: "users", t: "Менторлық және профориентация", d: "Әр оқушыға жеке ментор және профориентолог консультациясы." },
    ],
    rewardTitle: "Мектеп әкімшілігі ресми жариялайды",
    rewardSub: "Нағыз ҰБТ-да жоғары нәтиже көрсеткен оқушыларға қаржылай сыйақы",
    rewards: [
      { score: "138 балл", prize: "1 000 000 ₸" },
      { score: "139 балл", prize: "1 300 000 ₸" },
      { score: "140 балл", prize: "1 500 000 ₸" },
    ],
    rewardQuote: "«Кез-келген оқушы лайықты, бүгінгі дайындығың — ертеңгі жеңісіне апаратын баспалдақ»",
    progTitle: "Бағдарлама",
    progSub: "30 маусымға дейін қабылдау ашық",
    prog: [
      "ҰБТ, IELTS — қа жүйелі дайындық",
      "Мықты педагогикалық құрам",
      "Менторлық жүйе",
      "Профориентолог консультациясы",
    ],
    teachTitle: "Біздің ұстаздар",
    teachSub: "Тәжірибе мен нәтиже",
    contactTitle: "Орныңды бүгін брондап қой",
    contactSub: "Қабылдау жабылмай тұрып тіркел",
    addr: "Самал-1, Сүлейменов 17 (Қазиев 80/1), Шымкент",
    phone: "+7 705 520 76 10",
    formName: "Аты-жөні",
    formPhone: "Телефон нөмірі",
    formClass: "Сынып",
    formSubmit: "Өтініш қалдыру",
    formDone: "Рахмет! Жақын арада хабарласамыз.",
    footer: "Шымкенттегі ең нәтижелі ҰБТ-ға дайындайтын офлайн мектеп",
    mapTitle: "Бізді картадан табыңыз",
    mapRoute: "Бағыт салу",
    workHours: "Дс–Сб: 09:00–19:00",
  },
  ru: {
    nav: ["Почему мы?", "Программа", "Результаты", "Педагоги", "Контакты"],
    eyebrow: "ЕНТ · IELTS · ШКОЛА · ШЫМКЕНТ",
    h1a: "130+ баллов —",
    h1b: "не мечта, а цель!",
    lede: "Системная подготовка к ЕНТ и IELTS для учеников 10–11 классов. Педагоги с зарубежным опытом, менторская система и реальный результат.",
    ctaPrimary: "Забронировать место",
    ctaSecondary: "Бесплатная консультация",
    promo: "Первым 50 ученикам — скидка 30 000 тг",
    statsTitle: "Мы говорим цифрами",
    stats: [
      { n: "416", l: "выпускников" },
      { n: "84", l: "гос. грант (2024–2025)" },
      { n: "90%", l: "реальный результат" },
      { n: "2022", l: "год основания" },
    ],
    whyTitle: "Почему Maximum School?",
    whySub: "Самая результативная офлайн-школа Шымкента",
    why: [
      { ic: "cap", t: "Сильная педагогическая база", d: "Преподаватели с зарубежным опытом, выпускники «Болашак» и магистры Nazarbayev University." },
      { ic: "chart", t: "Результативная система", d: "Более 10 лет опыта в сфере ЕНТ. 84 выпускника стали обладателями гос. гранта." },
      { ic: "globe", t: "Международный уровень", d: "Преподаватель английского уровня IELTS 8.5. Наши ученики учатся в университетах США." },
      { ic: "users", t: "Менторство и профориентация", d: "Персональный ментор и консультация профориентолога для каждого ученика." },
    ],
    rewardTitle: "Администрация школы официально объявляет",
    rewardSub: "Денежные премии ученикам с высоким результатом на реальном ЕНТ",
    rewards: [
      { score: "138 баллов", prize: "1 000 000 ₸" },
      { score: "139 баллов", prize: "1 300 000 ₸" },
      { score: "140 баллов", prize: "1 500 000 ₸" },
    ],
    rewardQuote: "«Любой ученик достоин: сегодняшняя подготовка — ступень к завтрашней победе»",
    progTitle: "Программа",
    progSub: "Приём открыт до 30 июня",
    prog: [
      "Системная подготовка к ЕНТ и IELTS",
      "Сильный преподавательский состав",
      "Менторская система",
      "Консультация профориентолога",
    ],
    teachTitle: "Наши педагоги",
    teachSub: "Опыт и результат",
    contactTitle: "Забронируй место сегодня",
    contactSub: "Запишись, пока приём не закрыт",
    addr: "Самал-1, Сулейменов 17 (Казиев 80/1), Шымкент",
    phone: "+7 705 520 76 10",
    formName: "Имя и фамилия",
    formPhone: "Номер телефона",
    formClass: "Класс",
    formSubmit: "Оставить заявку",
    formDone: "Спасибо! Скоро свяжемся с вами.",
    footer: "Самая результативная офлайн-школа подготовки к ЕНТ в Шымкенте",
    mapTitle: "Найдите нас на карте",
    mapRoute: "Построить маршрут",
    workHours: "Пн–Сб: 09:00–19:00",
  },
};

// маленький набор инлайн-иконок (без библиотек)
const Icon = ({ name, size = 26, color = C.maroon }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "cap": return <svg {...p}><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" /></svg>;
    case "chart": return <svg {...p}><path d="M3 3v18h18" /><rect x="7" y="12" width="3" height="6" /><rect x="12" y="8" width="3" height="10" /><rect x="17" y="4" width="3" height="14" /></svg>;
    case "globe": return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" /></svg>;
    case "users": return <svg {...p}><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5" /><path d="M16 6a3 3 0 010 6M21 20c0-2-1.2-3.6-3-4.4" /></svg>;
    case "pin": return <svg {...p}><path d="M12 22s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "phone": return <svg {...p}><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.2a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.8 2z" /></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case "trophy": return <svg {...p} stroke={color}><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z" /><path d="M7 5H4v2a3 3 0 003 3M17 5h3v2a3 3 0 01-3 3" /></svg>;
    case "check": return <svg {...p} stroke={color}><path d="M20 6L9 17l-5-5" /></svg>;
    case "star": return <svg {...p} stroke={color} fill={color}><path d="M12 2l3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.3 3.2L7 14.2l-5-4.8 7-.9L12 2z" /></svg>;
    default: return null;
  }
};

// круглая иконка-ссылка (телефон / соцсети) для футера
function SocialLink({ href, label, size = 40, children }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      title={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: size, height: size, borderRadius: 999,
        color: hover ? C.maroonInk : C.white,
        background: hover ? C.goldLight : "rgba(255,255,255,0.08)",
        border: `1px solid ${hover ? C.goldLight : "rgba(255,255,255,0.16)"}`,
        transition: "all .2s ease", textDecoration: "none",
      }}
    >
      {children}
    </a>
  );
}

// горизонтальный логотип-лок: иконка-книжка слева + надпись «Maximum» справа.
// light=true → на тёмном фоне (белая надпись); иначе → на светлом (бордовая).
const Logo = ({ size = 44, light = false }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.28) }}>
    <img
      src="assets/maximum-icon.png"
      alt=""
      aria-hidden="true"
      style={{
        height: size,
        width: size,
        display: "block",
        borderRadius: Math.round(size * 0.22),
        objectFit: "cover",
        border: light ? "1px solid rgba(255,255,255,0.18)" : `1px solid ${C.line}`,
      }}
    />
    <span
      style={{
        fontSize: Math.round(size * 0.6),
        fontWeight: 800,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        color: light ? C.white : C.maroon,
        fontFamily: "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif",
        whiteSpace: "nowrap",
      }}
    >
      Maximum
    </span>
  </span>
);

// счётчик чисел при появлении в зоне видимости
function useCountUp(target, run) {
  const [val, setVal] = useState(0);
  const numeric = parseInt(String(target).replace(/\D/g, ""), 10);
  const suffix = String(target).replace(/[0-9]/g, "");
  useEffect(() => {
    if (!run || isNaN(numeric)) return;
    let raf, start;
    const dur = 1100;
    const tick = (t) => {
      if (!start) start = t;
      const k = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      setVal(Math.round(numeric * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, numeric]);
  if (isNaN(numeric)) return target;
  return `${val.toLocaleString("ru-RU")}${suffix}`;
}

function Reveal({ children, delay = 0, style }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? "translateY(0)" : "translateY(24px)",
        transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function StatCard({ n, l, run, delay, onDark }) {
  const display = useCountUp(n, run);
  const numStyle = onDark
    ? { background: GOLD_GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", color: C.gold }
    : { color: C.maroon };
  // если в конце подписи есть скобка с годами — выносим её на отдельную строку под текстом
  const m = String(l).match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  const main = m ? m[1] : l;
  const sub = m ? m[2] : null;
  return (
    <Reveal delay={delay}>
      <div style={{ textAlign: "center", padding: "8px 14px" }}>
        <div style={{ fontSize: "clamp(38px,5.5vw,60px)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em", ...numStyle }}>
          {display}
        </div>
        <div style={{ marginTop: 10, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: onDark ? "rgba(255,255,255,0.75)" : C.mute, fontWeight: 600 }}>
          {main}
          {sub && <div style={{ marginTop: 3 }}>{sub}</div>}
        </div>
      </div>
    </Reveal>
  );
}

// карточка денежной награды за результат ЕНТ (обычная / featured)
function RewardCard({ score, prize, featured, badge, delay }) {
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
          height: "100%",
          boxSizing: "border-box",
          borderRadius: 20,
          padding: featured ? "16px 24px 34px" : "34px 24px",
          color: featured ? C.maroonInk : C.white,
          background: featured
            ? GOLD_GRAD
            : "linear-gradient(160deg, rgba(255,255,255,0.09), rgba(255,255,255,0.025))",
          border: featured
            ? "1px solid rgba(255,255,255,0.35)"
            : `1px solid ${hover ? "rgba(201,162,39,0.55)" : "rgba(255,255,255,0.14)"}`,
          transform: hover
            ? (featured ? "translateY(-14px)" : "translateY(-6px)")
            : (featured ? "translateY(-8px)" : "none"),
          boxShadow: featured
            ? (hover ? "0 24px 54px rgba(201,162,39,0.50)" : "0 16px 40px rgba(201,162,39,0.34)")
            : (hover ? "0 16px 38px rgba(0,0,0,0.32)" : "0 4px 14px rgba(0,0,0,0.18)"),
          transition: "transform .3s cubic-bezier(.2,.7,.2,1), box-shadow .3s ease, border-color .3s ease",
        }}
      >
        {/* диагональный блик на золотой карточке */}
        {featured && (
          <div aria-hidden="true" style={{
            position: "absolute", top: 0, bottom: 0, width: "60%",
            left: hover ? "120%" : "-70%",
            background: "linear-gradient(105deg, transparent, rgba(255,255,255,0.55), transparent)",
            transition: "left .8s ease", pointerEvents: "none",
          }} />
        )}
        {/* тонкая золотая линия сверху у обычных карточек */}
        {!featured && (
          <div aria-hidden="true" style={{
            position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            width: hover ? 88 : 52, height: 3, borderRadius: 2, background: GOLD_GRAD,
            transition: "width .3s ease",
          }} />
        )}

        {/* верхний бейдж */}
        {featured ? (
          <div style={{ marginBottom: 14, position: "relative" }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              fontSize: 11.5, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase",
              color: C.maroonInk, background: "rgba(92,17,22,0.16)", borderRadius: 999, padding: "6px 14px",
            }}>
              <Icon name="star" size={13} color={C.maroonInk} /> {badge}
            </span>
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <Icon name="trophy" size={28} color={C.goldLight} />
          </div>
        )}

        {/* балл — «пилюля» */}
        <div style={{
          display: "inline-block",
          fontSize: 13.5, fontWeight: 700, letterSpacing: "0.02em",
          padding: "5px 14px", borderRadius: 999,
          color: featured ? C.maroonInk : C.goldLight,
          background: featured ? "rgba(92,17,22,0.12)" : "rgba(201,162,39,0.14)",
          border: featured ? "1px solid rgba(92,17,22,0.18)" : "1px solid rgba(201,162,39,0.30)",
        }}>
          {score}
        </div>

        {/* разделитель */}
        <div aria-hidden="true" style={{
          width: 40, height: 1, margin: "16px auto 14px",
          background: featured ? "rgba(92,17,22,0.22)" : "rgba(255,255,255,0.16)",
        }} />

        {/* сумма */}
        <div style={{ position: "relative", fontSize: "clamp(26px,3.6vw,36px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
          {prize}
        </div>
      </div>
    </Reveal>
  );
}

// светлая карточка преподавателя: фото сверху + имя, предмет и бейдж снизу
function TeacherCard({ name, role, tag, photo, delay }) {
  const [hover, setHover] = useState(false);
  const [imgOk, setImgOk] = useState(Boolean(photo));
  const hasPhoto = photo && imgOk;
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: C.white,
          borderRadius: 18,
          overflow: "hidden",
          border: `1px solid ${C.line}`,
          height: "100%",
          boxShadow: hover ? "0 16px 36px rgba(27,20,16,0.14)" : "0 4px 16px rgba(27,20,16,0.06)",
          transform: hover ? "translateY(-6px)" : "none",
          transition: "transform .3s cubic-bezier(.2,.7,.2,1), box-shadow .3s ease",
        }}
      >
        {/* фото сверху; если фото нет — мягкая заглушка с иконкой */}
        <div style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: hasPhoto ? C.cream : `linear-gradient(150deg, ${C.maroon}, ${C.maroonDeep})` }}>
          {hasPhoto ? (
            <img
              src={photo}
              alt={name}
              onError={() => setImgOk(false)}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: hover ? "scale(1.05)" : "scale(1)", transition: "transform .5s ease" }}
            />
          ) : (
            <>
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 50% 30%, rgba(232,199,102,0.22), transparent 62%)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.9 }}>
                <Icon name="cap" size={42} color={C.goldLight} />
              </div>
            </>
          )}
          {/* бейдж-достижение */}
          <div style={{ position: "absolute", top: 12, left: 12, fontSize: 11.5, fontWeight: 700, color: C.maroonInk, background: GOLD_GRAD, borderRadius: 999, padding: "5px 12px", boxShadow: "0 3px 10px rgba(0,0,0,0.16)" }}>{tag}</div>
        </div>

        {/* подпись */}
        <div style={{ padding: "16px 18px 18px" }}>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.01em", color: C.ink }}>{name}</div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: C.maroon, marginTop: 4 }}>{role}</div>
        </div>
      </div>
    </Reveal>
  );
}


export default function MaximumSchool() {
  const [lang, setLang] = useState("kz");
  const [scrolled, setScrolled] = useState(false);
  const [statsRun, setStatsRun] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(-1);
  const [lightbox, setLightbox] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", klass: "10" });
  const [sent, setSent] = useState(false);
  const statsRef = useRef(null);
  const t = T[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll-spy: подсветка активного раздела в навигации
  useEffect(() => {
    const ids = ["why", "program", "results", "teachers", "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveNav(ids.indexOf(e.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStatsRun(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i) => {
    setMenuOpen(false);
    const ids = ["why", "program", "results", "teachers", "contact"];
    document.getElementById(ids[i])?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim()) return;
    setSent(true);
  };

  const navIds = ["why", "program", "results", "teachers", "contact"];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", color: C.ink, background: C.white, overflowX: "hidden" }}>
      {/* ── NAV ── */}
      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? "rgba(255,252,247,0.55)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(170%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(170%)" : "none",
          borderBottom: "1px solid transparent",
          boxShadow: scrolled ? "0 10px 36px rgba(27,20,16,0.12)" : "none",
          transition: "background .3s ease, box-shadow .3s ease, backdrop-filter .3s ease",
        }}
      >
        {/* золотая градиентная линия со свечением снизу стекла */}
        <div aria-hidden="true" style={{
          position: "absolute", left: 0, right: 0, bottom: 0, height: 2.5,
          background: GOLD_GRAD,
          opacity: scrolled ? 1 : 0,
          boxShadow: scrolled ? "0 1px 16px rgba(201,162,39,0.6)" : "none",
          transition: "opacity .35s ease, box-shadow .35s ease",
          pointerEvents: "none", zIndex: 1,
        }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo light={!scrolled} />
          <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="mx-nav">
            {t.nav.map((label, i) => (
              <button
                key={i}
                onClick={(e) => { go(i); e.currentTarget.blur(); }}
                className={activeNav === i ? "mx-navlink active" : "mx-navlink"}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: "9px 15px", fontSize: 15, fontWeight: 600, letterSpacing: "0.005em",
                  color: activeNav === i
                    ? (scrolled ? C.maroon : C.goldLight)
                    : (scrolled ? C.ink : "rgba(255,255,255,0.92)"),
                  fontFamily: "inherit", borderRadius: 10,
                }}
              >
                {label}
              </button>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              display: "flex", borderRadius: 999, overflow: "hidden",
              border: `1px solid ${scrolled ? C.line : "rgba(255,255,255,0.4)"}`,
            }}>
              {["kz", "ru"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    border: "none", cursor: "pointer", padding: "6px 13px",
                    fontSize: 13, fontWeight: 700, fontFamily: "inherit",
                    background: lang === l ? C.maroon : "transparent",
                    color: lang === l ? C.white : (scrolled ? C.ink : C.white),
                    transition: "all .2s",
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="mx-burger"
              aria-label="menu"
              style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 6 }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" stroke={scrolled ? C.ink : C.white} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .3s ease" }}>
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
              </svg>
            </button>
          </div>
        </div>
        <div className={menuOpen ? "mx-menu open" : "mx-menu"}>
          <div className="mx-menu-inner">
            {t.nav.map((label, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="mx-menu-item"
                style={{ transitionDelay: menuOpen ? `${90 + i * 55}ms` : "0ms" }}
              >
                <span className="mx-menu-num">0{i + 1}</span>
                <span style={{ flex: 1 }}>{label}</span>
                <svg className="mx-menu-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            ))}
            <button
              onClick={() => go(4)}
              className="mx-menu-cta"
              style={{ transitionDelay: menuOpen ? `${90 + t.nav.length * 55}ms` : "0ms" }}
            >
              {t.ctaPrimary}
            </button>
            <a href={`tel:${t.phone.replace(/[^+\d]/g, "")}`} className="mx-menu-phone" style={{ transitionDelay: menuOpen ? `${120 + t.nav.length * 55}ms` : "0ms" }}>
              <Icon name="phone" size={17} color={C.goldLight} /> {t.phone}
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ position: "relative", background: C.maroonDeep, color: C.white, paddingTop: 150, paddingBottom: 90, overflow: "hidden" }}>
        {/* фоновые золотые кольца — при загрузке золото «пробегает» по кругу и остаётся */}
        <svg width="460" height="460" viewBox="0 0 460 460" aria-hidden="true" style={{ position: "absolute", top: -120, right: -120, pointerEvents: "none" }}>
          <circle cx="230" cy="230" r="210" fill="none" stroke={C.goldLight} strokeOpacity="0.4" strokeWidth="40" strokeLinecap="round" transform="rotate(-90 230 230)"
            style={{ "--len": 1319.5, strokeDasharray: "var(--len)", strokeDashoffset: 0, animation: "mx-draw 2.6s cubic-bezier(.4,.1,.2,1) .2s both" }} />
        </svg>
        <svg width="380" height="380" viewBox="0 0 380 380" aria-hidden="true" style={{ position: "absolute", bottom: -160, left: -100, pointerEvents: "none" }}>
          <circle cx="190" cy="190" r="175" fill="none" stroke={C.goldLight} strokeOpacity="0.5" strokeWidth="30" strokeLinecap="round" transform="rotate(-90 190 190)"
            style={{ "--len": 1099.6, strokeDasharray: "var(--len)", strokeDashoffset: 0, animation: "mx-draw 2.6s cubic-bezier(.4,.1,.2,1) .45s both" }} />
        </svg>
        {/* золотая watermark-цифра 1 — контур «прорисовывается» золотом при загрузке */}
        <svg aria-hidden="true" width="360" height="520" viewBox="0 0 360 520" style={{ position: "absolute", bottom: -90, right: 20, pointerEvents: "none", userSelect: "none" }}>
          <text x="180" y="450" textAnchor="middle" fontSize="460" fontWeight="800" fontFamily="inherit"
            fill={C.gold} fillOpacity="0.05" stroke={C.goldLight} strokeOpacity="0.5" strokeWidth="2.5" strokeLinejoin="round"
            style={{ "--len": 1300, strokeDasharray: "var(--len)", strokeDashoffset: 0, animation: "mx-draw 2.8s cubic-bezier(.4,.1,.2,1) .6s both" }}>1</text>
        </svg>
        <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", padding: "0 22px", textAlign: "center" }}>
          <Reveal>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 13.5, fontWeight: 700, letterSpacing: "0.14em", color: C.goldLight, marginBottom: 22, border: `1px solid ${C.goldLine}`, borderRadius: 999, padding: "7px 18px" }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: C.gold, display: "inline-block" }} />
              {t.eyebrow}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 style={{ fontSize: "clamp(40px,7vw,82px)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em", margin: 0 }}>
              {t.h1a}<br />
              <span style={{ display: "inline-block", position: "relative", color: "#FFFFFF" }}>
                {t.h1b}
                <span style={{ position: "absolute", left: 0, right: 0, bottom: -8, height: 4, background: GOLD_GRAD, borderRadius: 2 }} />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p style={{ maxWidth: 620, margin: "30px auto 0", fontSize: "clamp(16px,2vw,19px)", lineHeight: 1.6, color: "rgba(255,255,255,0.82)" }}>
              {t.lede}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 38 }}>
              <button onClick={() => go(4)} className="mx-gold-btn" style={{ background: GOLD_GRAD, color: C.ink, border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 6px 20px rgba(201,162,39,0.28)" }}>
                {t.ctaPrimary}
              </button>
              <a href="https://wa.me/77055207610" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.08)", color: C.white, border: "1px solid rgba(255,255,255,0.3)", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 600, cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                {t.ctaSecondary}
              </a>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div style={{ marginTop: 34, display: "inline-flex", alignItems: "center", gap: 9, background: "rgba(201,162,39,0.14)", border: `1px solid ${C.goldLine}`, color: C.goldLight, padding: "10px 20px", borderRadius: 999, fontSize: 14, fontWeight: 700 }}>
              <Icon name="star" size={16} color={C.goldLight} />
              {t.promo}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} style={{ background: C.maroonDeep, padding: "72px 22px" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ textAlign: "center", fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 8px", color: C.white }}>
              {t.statsTitle}
            </h2>
            <div style={{ width: 64, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto 44px" }} />
          </Reveal>
          {/* латунная плашка: верхний светлый кант + нижняя тень */}
          <div style={{
            borderRadius: 18,
            padding: "10px 0",
            background: "rgba(0,0,0,0.12)",
            borderTop: "1px solid rgba(232,199,102,0.35)",
            borderBottom: "1px solid rgba(0,0,0,0.35)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
              {t.stats.map((s, i) => (
                <div key={i} style={{
                  borderLeft: i === 0 ? "none" : `1px solid ${C.goldLine}`,
                }} className="mx-stat-cell">
                  <StatCard n={s.n} l={s.l} run={statsRun} delay={i * 100} onDark />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY ── */}
      <section id="why" style={{ padding: "84px 22px", background: C.white }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div style={{ color: C.maroon, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.1em", marginBottom: 12 }}>{t.whySub.toUpperCase()}</div>
              <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 16px" }}>{t.whyTitle}</h2>
              <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto" }} />
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 22 }}>
            {t.why.map((w, i) => (
              <Reveal key={i} delay={i * 90}>
                <div style={{ background: C.cream, borderRadius: 18, padding: "30px 26px", height: "100%", border: `1px solid ${C.goldLine}` }}>
                  <div style={{ width: 54, height: 54, borderRadius: 14, background: C.white, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, border: `1px solid ${C.goldLine}` }}>
                    <Icon name={w.ic} color={C.gold} />
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-0.01em" }}>{w.t}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: C.mute, margin: 0 }}>{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAM ── */}
      <section id="program" style={{ padding: "84px 22px", background: C.cream }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }} className="mx-split">
          <Reveal>
            <div>
              <div style={{ color: C.maroon, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.1em", marginBottom: 12 }}>{t.progSub.toUpperCase()}</div>
              <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 26px" }}>{t.progTitle}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {t.prog.map((p, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ flexShrink: 0, width: 28, height: 28, borderRadius: 999, background: "rgba(201,162,39,0.16)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>
                      <Icon name="check" size={17} color={C.goldDeep} />
                    </div>
                    <span style={{ fontSize: 17, fontWeight: 500 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div style={{ background: C.maroon, borderRadius: 22, padding: "44px 36px", color: C.white, position: "relative", overflow: "hidden", borderTop: `3px solid ${C.gold}` }}>
              <div style={{ position: "absolute", top: -50, right: -50, width: 180, height: 180, borderRadius: "50%", border: "24px solid rgba(201,162,39,0.10)" }} />
              <div style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em" }}>10–11 {lang === "kz" ? "сыныптар" : "классы"}</div>
              <div style={{ fontSize: "clamp(40px,6vw,64px)", fontWeight: 800, lineHeight: 1, margin: "14px 0 8px", letterSpacing: "-0.03em" }}>130<span style={{ background: GOLD_GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>+</span></div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{lang === "kz" ? "балл — мақсат" : "баллов — цель"}</div>
              <div style={{ height: 1, background: C.goldLine, margin: "26px 0" }} />
              <button onClick={() => go(4)} className="mx-gold-btn" style={{ background: GOLD_GRAD, color: C.ink, border: "none", borderRadius: 12, padding: "14px 24px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", width: "100%" }}>
                {t.ctaPrimary}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── RESULTS / REWARDS ── */}
      <section id="results" style={{ padding: "88px 22px", background: C.maroonInk, color: C.white, position: "relative", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", top: 30, left: "50%", transform: "translateX(-50%)", opacity: 0.07 }}>
          <Icon name="trophy" size={320} color={C.gold} />
        </div>
        <div style={{ position: "relative", maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <Icon name="trophy" size={48} color={C.gold} />
            <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "16px 0 14px" }}>{t.rewardTitle}</h2>
            <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto 18px" }} />
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.78)", maxWidth: 560, margin: "0 auto 46px", lineHeight: 1.55 }}>{t.rewardSub}</p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18, maxWidth: 760, margin: "0 auto", alignItems: "stretch" }}>
            {t.rewards.map((r, i) => (
              <RewardCard
                key={i}
                score={r.score}
                prize={r.prize}
                featured={i === 2}
                badge={lang === "kz" ? "ең жоғары" : "максимум"}
                delay={i * 120}
              />
            ))}
          </div>
          <Reveal delay={300}>
            <p style={{ marginTop: 46, fontStyle: "italic", fontSize: 17, color: C.goldLight, maxWidth: 600, marginLeft: "auto", marginRight: "auto", lineHeight: 1.55 }}>
              {t.rewardQuote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── РЕАЛЬНЫЕ РЕЗУЛЬТАТЫ — бегущая лента ── */}
      <section style={{ padding: "78px 0", background: `linear-gradient(180deg, ${C.maroonInk} 0%, ${C.maroon} 100%)`, overflow: "hidden" }}>
        <div style={{ textAlign: "center", padding: "0 22px", marginBottom: 42 }}>
          <Reveal>
            <div style={{ color: C.goldLight, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.12em", marginBottom: 12 }}>
              {lang === "kz" ? "НАҒЫЗ НӘТИЖЕЛЕР" : "РЕАЛЬНЫЕ РЕЗУЛЬТАТЫ"}
            </div>
            <h2 style={{ color: C.white, fontSize: "clamp(26px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 14px" }}>
              {lang === "kz" ? "Оқушыларымыздың ҰБТ нәтижелері" : "Результаты ЕНТ наших учеников"}
            </h2>
            <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto" }} />
          </Reveal>
        </div>
        <div className="mx-marquee">
          <div className="mx-marquee-track">
            {Array.from({ length: 9 }, (_, k) => k + 1)
              .concat(Array.from({ length: 9 }, (_, k) => k + 1))
              .map((n, i) => (
                <button key={i} className="mx-result-card" onClick={() => setLightbox(n)} aria-label={lang === "kz" ? "ҰБТ нәтижесі" : "Результат ЕНТ"}>
                  <img src={`assets/results/result-${n}.jpg`} alt={lang === "kz" ? "ҰБТ нәтижесі" : "Результат ЕНТ"} loading="lazy" draggable="false" />
                </button>
              ))}
          </div>
        </div>
      </section>

      {/* ── TEACHERS ── */}
      <section id="teachers" style={{ padding: "84px 22px", background: `linear-gradient(180deg, ${C.white} 0%, ${C.cream} 100%)` }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ color: C.maroon, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.1em", marginBottom: 12 }}>{t.teachSub.toUpperCase()}</div>
              <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 16px" }}>{t.teachTitle}</h2>
              <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto" }} />
            </div>
          </Reveal>
          <div className="mx-teachers" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 24 }}>
            {[
              { name: "Серік Аманов", roleKz: "Математика мұғалімі", roleRu: "Учитель математики", tag: lang === "kz" ? "«Болашақ» түлегі" : "Выпускник «Болашак»", photo: "assets/teachers/teacher-1.jpg" },
              { name: "Динара Қасымова", roleKz: "Физика мұғалімі", roleRu: "Учитель физики", tag: "Nazarbayev University", photo: "assets/teachers/teacher-2.jpg" },
              { name: "Әсел Нұрланқызы", roleKz: "Ағылшын тілі мұғалімі", roleRu: "Учитель английского", tag: "IELTS 8.5", photo: "assets/teachers/teacher-3.jpg" },
              { name: "Бекзат Оспанов", roleKz: "Химия / Биология мұғалімі", roleRu: "Учитель химии / биологии", tag: lang === "kz" ? "10+ жыл тәжірибе" : "10+ лет опыта", photo: "assets/teachers/teacher-4.jpg" },
              { name: "Гүлназ Сейтова", roleKz: "Қазақ тілі мен әдебиеті", roleRu: "Учитель казахского языка", tag: lang === "kz" ? "Үздік педагог" : "Лучший педагог", photo: "assets/teachers/teacher-5.jpg" },
              { name: "Нұрлан Ахметов", roleKz: "Тарих мұғалімі", roleRu: "Учитель истории", tag: lang === "kz" ? "Ғылым магистрі" : "Магистр наук", photo: "assets/teachers/teacher-6.jpg" },
              { name: "Айгерім Тұрсын", roleKz: "Информатика мұғалімі", roleRu: "Учитель информатики", tag: lang === "kz" ? "IT ментор" : "IT-ментор", photo: "assets/teachers/teacher-7.jpg" },
              { name: "Мадина Жұмабек", roleKz: "География мұғалімі", roleRu: "Учитель географии", tag: lang === "kz" ? "5+ жыл тәжірибе" : "5+ лет опыта", photo: "assets/teachers/teacher-8.jpg" },
            ].map((p, i) => (
              <TeacherCard
                key={i}
                name={p.name}
                role={lang === "kz" ? p.roleKz : p.roleRu}
                tag={p.tag}
                photo={p.photo}
                delay={Math.min(i, 4) * 70}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "84px 22px", background: C.cream }}>
        <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }} className="mx-split">
          <Reveal>
            <div>
              <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 14px" }}>{t.contactTitle}</h2>
              <p style={{ fontSize: 17, color: C.mute, margin: "0 0 30px", lineHeight: 1.55 }}>{t.contactSub}</p>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 18 }}>
                <Icon name="pin" size={22} color={C.gold} />
                <span style={{ fontSize: 16, fontWeight: 500 }}>{t.addr}</span>
              </div>
              <a href="tel:+77055207610" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none", color: C.ink }}>
                <Icon name="phone" size={22} color={C.gold} />
                <span style={{ fontSize: 20, fontWeight: 700 }}>{t.phone}</span>
              </a>
              <a href="https://wa.me/77055207610" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 26, color: C.maroon, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
                WhatsApp →
              </a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div style={{ background: C.white, borderRadius: 20, padding: "32px 30px", border: `1px solid ${C.line}` }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 10px" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(201,162,39,0.16)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                    <Icon name="check" size={30} color={C.goldDeep} />
                  </div>
                  <p style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{t.formDone}</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <Field label={t.formName} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                  <Field label={t.formPhone} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+7 ___ ___ __ __" />
                  <div>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.mute, marginBottom: 7 }}>{t.formClass}</label>
                    <div style={{ display: "flex", gap: 10 }}>
                      {["10", "11"].map((k) => (
                        <button key={k} onClick={() => setForm({ ...form, klass: k })} style={{
                          flex: 1, padding: "11px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontSize: 15, fontWeight: 600,
                          border: `1.5px solid ${form.klass === k ? C.maroon : C.line}`,
                          background: form.klass === k ? "rgba(126,26,32,0.06)" : C.white,
                          color: form.klass === k ? C.maroon : C.mute,
                          transition: "all .15s",
                        }}>{k} {lang === "kz" ? "сынып" : "класс"}</button>
                      ))}
                    </div>
                  </div>
                  <button onClick={submit} style={{ background: C.maroon, color: C.white, border: "none", borderRadius: 12, padding: "15px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", marginTop: 6 }}>
                    {t.formSubmit}
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.ink, color: "rgba(255,255,255,0.7)" }}>
        {/* карта + адрес */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 22px 12px" }}>
          <h2 style={{ color: C.white, fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 28px", textAlign: "center" }}>
            {t.mapTitle}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 24, alignItems: "stretch" }} className="mx-split">
            {/* инфо-карточка */}
            <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, padding: "30px 28px", display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="pin" size={22} color={C.white} /></span>
                <div>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 3 }}>{lang === "kz" ? "Мекенжай" : "Адрес"}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.5 }}>{t.addr}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="phone" size={22} color={C.white} /></span>
                <div>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 3 }}>{lang === "kz" ? "Телефон" : "Телефон"}</div>
                  <a href="tel:+77055207610" style={{ fontSize: 17, fontWeight: 700, color: C.white, textDecoration: "none" }}>{t.phone}</a>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="clock" size={22} color={C.white} /></span>
                <div>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 3 }}>{lang === "kz" ? "Жұмыс уақыты" : "Часы работы"}</div>
                  <div style={{ fontSize: 15 }}>{t.workHours}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: "auto", flexWrap: "wrap" }}>
                <a href="https://2gis.kz/shymkent/search/Сулейменов 17" target="_blank" rel="noreferrer"
                   style={{ flex: "1 1 120px", textAlign: "center", background: C.white, color: C.maroon, fontWeight: 700, fontSize: 14, padding: "12px 14px", borderRadius: 10, textDecoration: "none" }}>
                  2GIS →
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=Сулейменов+17+Шымкент" target="_blank" rel="noreferrer"
                   style={{ flex: "1 1 120px", textAlign: "center", background: "transparent", color: C.white, border: "1px solid rgba(255,255,255,0.35)", fontWeight: 600, fontSize: 14, padding: "12px 14px", borderRadius: 10, textDecoration: "none" }}>
                  {t.mapRoute}
                </a>
              </div>
            </div>
            {/* карта */}
            <div style={{ borderRadius: 18, overflow: "hidden", minHeight: 320, border: "1px solid rgba(255,255,255,0.12)" }}>
              <iframe
                title="Maximum School — карта"
                src="https://maps.google.com/maps?q=Сулейменов%2017%20Шымкент&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", minHeight: 320, filter: "grayscale(0.15)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* нижняя полоса */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: 44 }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 22px", display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 20 }} className="mx-foot">
            <div style={{ justifySelf: "start", display: "flex", justifyContent: "center" }}>
              <Logo light size={52} />
            </div>
            <div style={{ justifySelf: "center", textAlign: "center", fontSize: 13, opacity: 0.5, whiteSpace: "nowrap" }}>© 2026 Maximum School · Шымкент</div>
            <div style={{ justifySelf: "end", display: "flex", alignItems: "center", gap: 12, marginRight: 12 }}>
              <SocialLink href="https://www.tiktok.com/@maximum.school" label="TikTok" size={48}>
                <svg viewBox="0 0 24 24" width={23} height={23} fill="currentColor">
                  <path d="M16.5 3c.3 2 1.5 3.6 3.5 3.9v2.6c-1.3.1-2.5-.3-3.5-1v5.9c0 3-2.4 5.4-5.4 5.4S5.7 17.4 5.7 14.4c0-2.8 2.1-5.1 4.8-5.4v2.7c-1.2.2-2.1 1.2-2.1 2.5 0 1.4 1.1 2.6 2.6 2.6s2.6-1.2 2.6-2.6V3h2.9z" />
                </svg>
              </SocialLink>
              <SocialLink href="https://www.instagram.com/maximum.school" label="Instagram" size={48}>
                <svg viewBox="0 0 24 24" width={23} height={23} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </SocialLink>
              <SocialLink href={`tel:${t.phone.replace(/[^+\d]/g, "")}`} label={t.phone} size={48}>
                <Icon name="phone" size={23} color="currentColor" />
              </SocialLink>
            </div>
          </div>
        </div>
      </footer>

      {/* lightbox — увеличенный постер результата */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(10,4,4,0.9)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 28, cursor: "zoom-out", animation: "mx-fade .25s ease" }}
        >
          <img src={`assets/results/result-${lightbox}.jpg`} alt={lang === "kz" ? "ҰБТ нәтижесі" : "Результат ЕНТ"} style={{ maxWidth: "92vw", maxHeight: "90vh", borderRadius: 16, boxShadow: "0 30px 90px rgba(0,0,0,0.6)" }} />
          <button
            onClick={() => setLightbox(null)}
            aria-label={lang === "kz" ? "Жабу" : "Закрыть"}
            style={{ position: "absolute", top: 20, right: 24, width: 46, height: 46, borderRadius: 999, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.32)", color: "#fff", fontSize: 22, cursor: "pointer", lineHeight: 1, backdropFilter: "blur(4px)" }}
          >
            ✕
          </button>
        </div>
      )}

      <style>{`
        * { box-sizing: border-box; margin: 0; }
        html { scroll-behavior: smooth; }
        /* золото «пробегает» по декоративным кольцам и остаётся */
        @keyframes mx-draw { from { stroke-dashoffset: var(--len); } to { stroke-dashoffset: 0; } }
        /* бегущая лента результатов */
        .mx-marquee {
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
        }
        .mx-marquee-track { display: flex; gap: 22px; width: max-content; padding: 6px 22px; animation: mx-scroll 40s linear infinite; }
        .mx-marquee:hover .mx-marquee-track { animation-play-state: paused; }
        @keyframes mx-scroll { from { transform: translateX(0); } to { transform: translateX(calc(-50% - 11px)); } }
        .mx-result-card {
          flex: 0 0 240px; padding: 0; border: none; background: none; cursor: pointer;
          border-radius: 16px; overflow: hidden; box-shadow: 0 14px 36px rgba(0,0,0,0.30);
          transition: transform .3s cubic-bezier(.2,.7,.2,1), box-shadow .3s ease;
        }
        .mx-result-card img { width: 100%; height: auto; display: block; border-radius: 16px; }
        .mx-result-card:hover { filter: none; transform: translateY(-8px) scale(1.025); box-shadow: 0 22px 50px rgba(0,0,0,0.42); }
        @keyframes mx-fade { from { opacity: 0; } to { opacity: 1; } }
        button { transition: filter .2s, transform .15s, box-shadow .2s; }
        button:hover { filter: brightness(0.97); }
        .mx-gold-btn:hover { filter: brightness(1.04); transform: translateY(-2px); box-shadow: 0 10px 28px rgba(201,162,39,0.38) !important; }
        /* ссылки навигации */
        .mx-navlink { position: relative; transition: color .2s ease, background .2s ease, transform .2s ease; }
        .mx-navlink::after {
          content: ""; position: absolute; left: 15px; right: 15px; bottom: 5px; height: 2px;
          background: ${GOLD_GRAD}; border-radius: 2px;
          transform: scaleX(0); transform-origin: center; transition: transform .28s cubic-bezier(.2,.7,.2,1);
        }
        .mx-navlink:hover { filter: none; background: rgba(201,162,39,0.12) !important; transform: translateY(-1px); }
        .mx-navlink:hover::after { transform: scaleX(1); }
        .mx-navlink:active { transform: translateY(0); }
        /* активный раздел — постоянное золотое подчёркивание */
        .mx-navlink.active::after { transform: scaleX(1); }
        /* убираем боксовую обводку фокуса у навигации — вместо неё золотое подчёркивание */
        .mx-navlink:focus, .mx-navlink:focus-visible { outline: none !important; }
        .mx-navlink:focus-visible::after { transform: scaleX(1); }
        /* ── мобильное меню ── */
        .mx-menu {
          overflow: hidden; max-height: 0; opacity: 0;
          background: linear-gradient(180deg, ${C.maroonDeep} 0%, ${C.maroonInk} 100%);
          border-top: 1px solid transparent;
          transition: max-height .5s cubic-bezier(.22,.7,.2,1), opacity .35s ease, border-color .35s ease;
        }
        .mx-menu.open { max-height: 600px; opacity: 1; border-top-color: ${C.goldLine}; }
        .mx-menu-inner { padding: 12px 24px 28px; }
        .mx-menu-item {
          display: flex; align-items: center; gap: 16px; width: 100%;
          background: none; border: none; cursor: pointer; font-family: inherit; text-align: left;
          padding: 17px 8px; font-size: 19px; font-weight: 700; letter-spacing: -0.01em;
          color: rgba(255,255,255,0.94);
          border-bottom: 1px solid rgba(255,255,255,0.09);
          transform: translateX(-16px); opacity: 0;
          transition: transform .45s cubic-bezier(.22,.7,.2,1), opacity .45s ease, color .2s ease, padding-left .2s ease;
        }
        .mx-menu.open .mx-menu-item { transform: translateX(0); opacity: 1; }
        .mx-menu-item:hover, .mx-menu-item:active { color: ${C.goldLight}; padding-left: 14px; }
        .mx-menu-item:focus, .mx-menu-item:focus-visible { outline: none !important; }
        .mx-menu-num { color: ${C.gold}; font-size: 13px; font-weight: 800; min-width: 22px; }
        .mx-menu-chevron { color: ${C.goldLight}; opacity: .55; }
        .mx-menu-cta {
          display: block; width: 100%; margin-top: 22px;
          background: ${GOLD_GRAD}; color: ${C.ink}; border: none; border-radius: 12px;
          padding: 16px; font-size: 15.5px; font-weight: 800; cursor: pointer; font-family: inherit;
          opacity: 0; transform: translateY(10px);
          transition: opacity .45s ease, transform .45s cubic-bezier(.22,.7,.2,1), filter .2s ease;
        }
        .mx-menu.open .mx-menu-cta { opacity: 1; transform: translateY(0); }
        .mx-menu-cta:hover { filter: brightness(1.05); }
        .mx-menu-phone {
          display: flex; align-items: center; justify-content: center; gap: 9px;
          margin-top: 16px; color: rgba(255,255,255,0.85); text-decoration: none;
          font-size: 15px; font-weight: 600; letter-spacing: 0.01em;
          opacity: 0; transition: opacity .45s ease;
        }
        .mx-menu.open .mx-menu-phone { opacity: 1; }
        a:focus-visible, button:focus-visible, input:focus-visible {
          outline: 2px solid ${C.gold}; outline-offset: 2px; border-radius: 6px;
        }
        @media (max-width: 860px) {
          .mx-nav { display: none !important; }
          .mx-burger { display: block !important; }
          .mx-split { grid-template-columns: 1fr !important; }
          .mx-stat-cell { border-left: none !important; }
        }
        @media (max-width: 600px) {
          .mx-teachers { grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
          .mx-foot { grid-template-columns: 1fr !important; gap: 18px !important; text-align: center; padding: 32px 22px !important; }
          .mx-foot > * { justify-self: center !important; margin-right: 0 !important; }
          .mx-foot > *:nth-child(3) { order: 2; }   /* соцсети сразу под лого */
          .mx-foot > *:nth-child(2) { order: 3; opacity: 0.45 !important; } /* копирайт — внизу */
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
        }
      `}</style>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.mute, marginBottom: 7 }}>{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "12px 14px", fontSize: 15, fontFamily: "inherit",
          border: `1.5px solid ${C.line}`, borderRadius: 10, outline: "none",
          background: C.white, color: C.ink, transition: "border-color .15s",
        }}
        onFocus={(e) => (e.target.style.borderColor = C.maroon)}
        onBlur={(e) => (e.target.style.borderColor = C.line)}
      />
    </div>
  );
}
