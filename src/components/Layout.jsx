import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { C, FONT, GOLD_GRAD } from "../lib/theme.js";
import { T, NAV } from "../content.js";
import { useRecords, useDocCounts } from "../lib/useRecords.js";
import { Icon, Logo, SocialLink } from "./ui.jsx";

const telHref = `tel:${T.phone.replace(/[^+\d]/g, "")}`;

// При переходе между вкладками страница должна открываться сверху,
// иначе новая страница показывается с середины предыдущей прокрутки.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/**
 * Пункт шапки с выпадающим списком разделов «Мектеп туралы».
 * Клик по самому пункту ведёт на общую страницу, наведение раскрывает список.
 */
function NavDropdown({ item, scrolled, sections }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const closeTimer = useRef(null);

  // Небольшая задержка на закрытие, чтобы курсор успел дойти до списка.
  const show = () => { clearTimeout(closeTimer.current); setOpen(true); };
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(false), 140); };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
      clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <span
      ref={wrapRef}
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      <NavLink
        to={item.to}
        className={({ isActive }) => (isActive ? "mx-navlink active" : "mx-navlink")}
        onFocus={show}
        aria-haspopup="true"
        aria-expanded={open}
        style={({ isActive }) => ({
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "9px 15px", fontSize: 15, fontWeight: 600, letterSpacing: "0.005em",
          textDecoration: "none", borderRadius: 10, fontFamily: "inherit",
          color: isActive
            ? (scrolled ? C.maroon : C.goldLight)
            : (scrolled ? C.ink : "rgba(255,255,255,0.92)"),
        })}
      >
        {item.label}
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s ease", opacity: 0.7 }}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </NavLink>

      <div className={open ? "mx-drop open" : "mx-drop"} role="menu">
        {sections === null ? (
          <div className="mx-drop-empty">Жүктелуде…</div>
        ) : sections.length === 0 ? (
          <div className="mx-drop-empty">Құжаттар әзірге жоқ</div>
        ) : (
          sections.map((s) => (
            <Link key={s.id} to={`/mektep-turaly/${s.slug}`} className="mx-drop-item" role="menuitem" onClick={() => setOpen(false)}>
              <span style={{ flex: 1, minWidth: 0 }}>{s.title}</span>
              <span className="mx-drop-count">{s.docCount}</span>
            </Link>
          ))
        )}
        <Link to="/mektep-turaly" className="mx-drop-all" onClick={() => setOpen(false)}>
          Барлық бөлімдер →
        </Link>
      </div>
    </span>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false); // раскрытие «Мектеп туралы» в мобильном меню
  const { pathname } = useLocation();

  // Разделы для выпадающего меню. Счётчики считаем по одному полю section,
  // а не по полным записям документов — иначе каждая страница качала бы
  // весь архив школы ради цифр рядом с названиями.
  const rawSections = useRecords("doc_sections", "sort_order");
  const counts = useDocCounts();
  const sections = rawSections === null
    ? null
    : rawSections.map((s) => ({ ...s, docCount: counts?.[s.id] ?? 0 }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Смена вкладки закрывает мобильное меню.
  useEffect(() => { setMenuOpen(false); setDocsOpen(false); }, [pathname]);

  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? "rgba(255,252,247,0.55)" : "transparent",
        backdropFilter: scrolled ? "blur(24px) saturate(170%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px) saturate(170%)" : "none",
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
        <Link to="/" aria-label="Басты бет" style={{ textDecoration: "none" }}>
          <Logo light={!scrolled} />
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="mx-nav">
          {NAV.map((item) =>
            item.dropdown ? (
              <NavDropdown key={item.to} item={item} scrolled={scrolled} sections={sections} />
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? "mx-navlink active" : "mx-navlink")}
                style={({ isActive }) => ({
                  padding: "9px 15px", fontSize: 15, fontWeight: 600, letterSpacing: "0.005em",
                  textDecoration: "none", borderRadius: 10, fontFamily: "inherit",
                  color: isActive
                    ? (scrolled ? C.maroon : C.goldLight)
                    : (scrolled ? C.ink : "rgba(255,255,255,0.92)"),
                })}
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="mx-burger"
          aria-label="Мәзір"
          aria-expanded={menuOpen}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 6 }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" stroke={scrolled ? C.ink : C.white} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {/* мобильное меню */}
      <div className={menuOpen ? "mx-menu open" : "mx-menu"}>
        <div className="mx-menu-inner">
          {NAV.map((item, i) => {
            const delay = { transitionDelay: menuOpen ? `${90 + i * 55}ms` : "0ms" };

            // «Мектеп туралы» в мобильном меню раскрывается списком разделов.
            if (item.dropdown) {
              return (
                <div key={item.to} style={{ ...delay }} className="mx-menu-group">
                  <button
                    type="button"
                    className="mx-menu-item"
                    aria-expanded={docsOpen}
                    onClick={() => setDocsOpen((v) => !v)}
                    style={delay}
                  >
                    <span className="mx-menu-num">0{i + 1}</span>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    <svg className="mx-menu-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                      style={{ transform: docsOpen ? "rotate(90deg)" : "none", transition: "transform .25s ease" }}>
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>

                  {docsOpen && (
                    <div className="mx-menu-sub">
                      {sections === null ? (
                        <span className="mx-menu-subitem" style={{ opacity: 0.6 }}>Жүктелуде…</span>
                      ) : sections.length === 0 ? (
                        <span className="mx-menu-subitem" style={{ opacity: 0.6 }}>Құжаттар әзірге жоқ</span>
                      ) : (
                        sections.map((s) => (
                          <Link key={s.id} to={`/mektep-turaly/${s.slug}`} className="mx-menu-subitem">
                            {s.title}
                            <span className="mx-drop-count">{s.docCount}</span>
                          </Link>
                        ))
                      )}
                      <Link to="/mektep-turaly" className="mx-menu-subitem" style={{ color: C.goldLight }}>
                        Барлық бөлімдер →
                      </Link>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="mx-menu-item"
                style={delay}
              >
                <span className="mx-menu-num">0{i + 1}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                <svg className="mx-menu-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </NavLink>
            );
          })}
          <Link
            to="/bailanys"
            className="mx-menu-cta"
            style={{ transitionDelay: menuOpen ? `${90 + NAV.length * 55}ms` : "0ms" }}
          >
            {T.ctaPrimary}
          </Link>
          <a href={telHref} className="mx-menu-phone" style={{ transitionDelay: menuOpen ? `${120 + NAV.length * 55}ms` : "0ms" }}>
            <Icon name="phone" size={17} color={C.goldLight} /> {T.phone}
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  // Карта и блок с адресом живут только на вкладке «Байланыс» —
  // в футере каждой страницы они были лишним повтором.
  return (
    <footer style={{ background: C.ink, color: "rgba(255,255,255,0.7)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 22px", display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 20 }} className="mx-foot">
          <div style={{ justifySelf: "start", display: "flex", justifyContent: "center" }}>
            <Logo light size={52} />
          </div>
          <div style={{ justifySelf: "center", textAlign: "center", fontSize: 13, opacity: 0.5, lineHeight: 1.6 }}>
            © {new Date().getFullYear()} Maximum School · Шымкент
            <br />
            <Link to="/admin" style={{ color: "inherit", textDecoration: "none", fontSize: 12 }}>
              Басқару панелі
            </Link>
          </div>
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
            <SocialLink href={telHref} label={T.phone} size={48}>
              <Icon name="phone" size={23} color="currentColor" />
            </SocialLink>
          </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div style={{ fontFamily: FONT, color: C.ink, background: C.white, overflowX: "hidden" }}>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />

      <style>{`
        * { box-sizing: border-box; margin: 0; }
        /* золото «пробегает» по декоративным кольцам и остаётся */
        @keyframes mx-draw { from { stroke-dashoffset: var(--len); } to { stroke-dashoffset: 0; } }
        @keyframes mx-fade { from { opacity: 0; } to { opacity: 1; } }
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
        /* карточки новостей */
        .mx-news-card { transition: transform .3s cubic-bezier(.2,.7,.2,1), box-shadow .3s ease; }
        .mx-news-card:hover { transform: translateY(-6px); box-shadow: 0 16px 38px rgba(27,20,16,0.13); }
        button { transition: filter .2s, transform .15s, box-shadow .2s; }
        button:hover { filter: brightness(0.97); }
        .mx-gold-btn:hover { filter: brightness(1.04); transform: translateY(-2px); box-shadow: 0 10px 28px rgba(201,162,39,0.38) !important; }
        /* вкладки в шапке */
        .mx-navlink { position: relative; transition: color .2s ease, background .2s ease, transform .2s ease; }
        .mx-navlink::after {
          content: ""; position: absolute; left: 15px; right: 15px; bottom: 5px; height: 2px;
          background: ${GOLD_GRAD}; border-radius: 2px;
          transform: scaleX(0); transform-origin: center; transition: transform .28s cubic-bezier(.2,.7,.2,1);
        }
        .mx-navlink:hover { filter: none; background: rgba(201,162,39,0.12) !important; transform: translateY(-1px); }
        .mx-navlink:hover::after { transform: scaleX(1); }
        .mx-navlink:active { transform: translateY(0); }
        /* активная вкладка — постоянное золотое подчёркивание */
        .mx-navlink.active::after { transform: scaleX(1); }
        .mx-navlink:focus, .mx-navlink:focus-visible { outline: none !important; }
        .mx-navlink:focus-visible::after { transform: scaleX(1); }
        /* ── выпадающее меню «Мектеп туралы» ── */
        .mx-drop {
          position: absolute; top: calc(100% + 10px); left: 50%;
          transform: translateX(-50%) translateY(-6px);
          min-width: 268px; padding: 8px; z-index: 60;
          background: rgba(255,252,247,0.97);
          backdrop-filter: blur(20px) saturate(160%);
          -webkit-backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid ${C.goldLine}; border-radius: 14px;
          box-shadow: 0 18px 44px rgba(27,20,16,0.20);
          opacity: 0; visibility: hidden; pointer-events: none;
          transition: opacity .2s ease, transform .2s cubic-bezier(.2,.7,.2,1), visibility .2s;
        }
        .mx-drop.open { opacity: 1; visibility: visible; pointer-events: auto; transform: translateX(-50%) translateY(0); }
        /* золотой «носик» вверху панели */
        .mx-drop::before {
          content: ""; position: absolute; top: -6px; left: 50%; margin-left: -6px;
          width: 12px; height: 12px; background: rgba(255,252,247,0.97);
          border-left: 1px solid ${C.goldLine}; border-top: 1px solid ${C.goldLine};
          transform: rotate(45deg);
        }
        .mx-drop-item {
          position: relative; display: flex; align-items: center; gap: 10;
          padding: 11px 13px; border-radius: 10px; text-decoration: none;
          color: ${C.ink}; font-size: 14.5px; font-weight: 600;
          transition: background .18s ease, color .18s ease, padding-left .18s ease;
        }
        .mx-drop-item:hover { background: rgba(201,162,39,0.14); color: ${C.maroon}; padding-left: 17px; }
        .mx-drop-count {
          flex-shrink: 0; min-width: 22px; text-align: center;
          font-size: 11.5px; font-weight: 800; color: ${C.goldDeep};
          background: rgba(201,162,39,0.16); border: 1px solid ${C.goldLine};
          border-radius: 999px; padding: 2px 7px; margin-left: 8px;
        }
        .mx-drop-empty { padding: 14px 13px; font-size: 14px; color: ${C.mute}; }
        .mx-drop-all {
          position: relative; display: block; margin-top: 4px; padding: 11px 13px;
          border-top: 1px solid ${C.line}; text-decoration: none;
          color: ${C.maroon}; font-size: 13.5px; font-weight: 700;
        }
        .mx-drop-all:hover { color: ${C.goldDeep}; }

        /* ── мобильное меню ── */
        .mx-menu-group { display: block; }
        .mx-menu-sub { padding: 4px 0 10px 38px; display: flex; flex-direction: column; }
        .mx-menu-subitem {
          display: flex; align-items: center; padding: 11px 4px; text-decoration: none;
          color: rgba(255,255,255,0.86); font-size: 15.5px; font-weight: 600;
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .mx-menu-subitem:hover { color: ${C.goldLight}; }
        .mx-menu {
          overflow: hidden; max-height: 0; opacity: 0;
          background: linear-gradient(180deg, ${C.maroonDeep} 0%, ${C.maroonInk} 100%);
          border-top: 1px solid transparent;
          transition: max-height .5s cubic-bezier(.22,.7,.2,1), opacity .35s ease, border-color .35s ease;
        }
        /* Запас по высоте с учётом раскрытого списка «Мектеп туралы»;
           если не влезает в экран — меню прокручивается, а не обрезается. */
        .mx-menu.open {
          max-height: min(1200px, calc(100vh - 74px));
          overflow-y: auto;
          opacity: 1;
          border-top-color: ${C.goldLine};
        }
        .mx-menu-inner { padding: 12px 24px 28px; }
        .mx-menu-item {
          display: flex; align-items: center; gap: 16px; width: 100%;
          background: none; border: none; cursor: pointer; font-family: inherit; text-align: left;
          padding: 17px 8px; font-size: 19px; font-weight: 700; letter-spacing: -0.01em;
          color: rgba(255,255,255,0.94); text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.09);
          transform: translateX(-16px); opacity: 0;
          transition: transform .45s cubic-bezier(.22,.7,.2,1), opacity .45s ease, color .2s ease, padding-left .2s ease;
        }
        .mx-menu.open .mx-menu-item { transform: translateX(0); opacity: 1; }
        .mx-menu-item:hover, .mx-menu-item.active { color: ${C.goldLight}; padding-left: 14px; }
        .mx-menu-item:focus, .mx-menu-item:focus-visible { outline: none !important; }
        .mx-menu-num { color: ${C.gold}; font-size: 13px; font-weight: 800; min-width: 22px; }
        .mx-menu-chevron { color: ${C.goldLight}; opacity: .55; }
        .mx-menu-cta {
          display: block; width: 100%; margin-top: 22px; text-align: center; text-decoration: none;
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
        @media (max-width: 900px) {
          .mx-nav { display: none !important; }
          .mx-burger { display: block !important; }
          .mx-split { grid-template-columns: 1fr !important; }
          .mx-stat-cell { border-left: none !important; }
        }
        @media (max-width: 600px) {
          .mx-teachers { grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
          .mx-foot { grid-template-columns: 1fr !important; gap: 18px !important; text-align: center; padding: 32px 22px !important; }
          .mx-foot > * { justify-self: center !important; margin-right: 0 !important; }
          .mx-foot > *:nth-child(3) { order: 2; }
          .mx-foot > *:nth-child(2) { order: 3; opacity: 0.45 !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
        }
      `}</style>
    </div>
  );
}
