import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fileUrl } from "../lib/pb.js";
import { useRecords } from "../lib/useRecords.js";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { T } from "../content.js";
import { Icon, Reveal } from "../components/ui.jsx";
import { StatCard } from "../components/cards.jsx";
import { fmtDate } from "../lib/date.js";

export default function Home() {
  const [statsRun, setStatsRun] = useState(false);
  const statsRef = useRef(null);
  const news = useRecords("news", "-published_at", 3);

  // Счётчики цифр запускаются, когда блок статистики попадает в кадр.
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setStatsRun(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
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
              {T.eyebrow}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 style={{ fontSize: "clamp(40px,7vw,82px)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em", margin: 0 }}>
              {T.h1a}<br />
              <span style={{ display: "inline-block", position: "relative", color: "#FFFFFF" }}>
                {T.h1b}
                <span style={{ position: "absolute", left: 0, right: 0, bottom: -8, height: 4, background: GOLD_GRAD, borderRadius: 2 }} />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p style={{ maxWidth: 620, margin: "30px auto 0", fontSize: "clamp(16px,2vw,19px)", lineHeight: 1.6, color: "rgba(255,255,255,0.82)" }}>
              {T.lede}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 38 }}>
              <Link to="/bailanys" className="mx-gold-btn" style={{ background: GOLD_GRAD, color: C.ink, border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, textDecoration: "none", boxShadow: "0 6px 20px rgba(201,162,39,0.28)" }}>
                {T.ctaPrimary}
              </Link>
              <a href="https://wa.me/77055207610" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.08)", color: C.white, border: "1px solid rgba(255,255,255,0.3)", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                {T.ctaSecondary}
              </a>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div style={{ marginTop: 34, display: "inline-flex", alignItems: "center", gap: 9, background: "rgba(201,162,39,0.14)", border: `1px solid ${C.goldLine}`, color: C.goldLight, padding: "10px 20px", borderRadius: 999, fontSize: 14, fontWeight: 700 }}>
              <Icon name="star" size={16} color={C.goldLight} />
              {T.promo}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── СТАТИСТИКА ── */}
      <section ref={statsRef} style={{ background: C.maroonDeep, padding: "72px 22px" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ textAlign: "center", fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 8px", color: C.white }}>
              {T.statsTitle}
            </h2>
            <div style={{ width: 64, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto 44px" }} />
          </Reveal>
          <div style={{
            borderRadius: 18, padding: "10px 0", background: "rgba(0,0,0,0.12)",
            borderTop: "1px solid rgba(232,199,102,0.35)", borderBottom: "1px solid rgba(0,0,0,0.35)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
              {T.stats.map((s, i) => (
                <div key={i} className="mx-stat-cell" style={{ borderLeft: i === 0 ? "none" : `1px solid ${C.goldLine}` }}>
                  <StatCard n={s.n} l={s.l} run={statsRun} delay={i * 100} onDark />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── КОРОТКО О ВКЛАДКАХ ── */}
      <section style={{ padding: "84px 22px", background: C.white }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 46 }}>
              <div style={{ color: C.maroon, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.1em", marginBottom: 12 }}>МЕКТЕП ТУРАЛЫ</div>
              <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 16px" }}>Не білгіңіз келеді?</h2>
              <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto" }} />
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 20 }}>
            {[
              { to: "/nege-biz", ic: "cap", t: "Неге біз?", d: "Мықты ұстаздар, менторлық жүйе және нақты нәтиже." },
              { to: "/bagdarlama", ic: "check", t: "Бағдарлама", d: "10–11 сыныпқа арналған ҰБТ мен IELTS дайындығы." },
              { to: "/natijeler", ic: "trophy", t: "Нәтижелер", d: "Түлектеріміздің нағыз ҰБТ баллдары және сыйақылар." },
              { to: "/ustazdar", ic: "users", t: "Ұстаздар", d: "Тәжірибелі педагогтар құрамымен танысыңыз." },
            ].map((card, i) => (
              <Reveal key={card.to} delay={i * 90}>
                <Link
                  to={card.to}
                  className="mx-news-card"
                  style={{
                    display: "block", height: "100%", textDecoration: "none", color: "inherit",
                    background: C.cream, borderRadius: 18, padding: "28px 24px", border: `1px solid ${C.goldLine}`,
                  }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: C.white, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, border: `1px solid ${C.goldLine}` }}>
                    <Icon name={card.ic} color={C.gold} />
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 8px", letterSpacing: "-0.01em" }}>{card.t}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.6, color: C.mute, margin: "0 0 14px" }}>{card.d}</p>
                  <span style={{ color: C.maroon, fontWeight: 700, fontSize: 14.5 }}>Толығырақ →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Лента результатов живёт на отдельной вкладке «Нәтижелер», здесь её не дублируем. */}

      {/* ── ЖАҢАЛЫҚТАР ── */}
      {news !== null && news.length > 0 && (
        <section style={{ padding: "84px 22px", background: C.white }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: 46 }}>
                <div style={{ color: C.maroon, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.1em", marginBottom: 12 }}>МЕКТЕП ӨМІРІ</div>
                <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 16px" }}>Жаңалықтар</h2>
                <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto" }} />
              </div>
            </Reveal>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 22 }}>
              {news.map((n, i) => (
                <Reveal key={n.id} delay={i * 90}>
                  <Link
                    to={`/janalyqtar/${n.slug}`}
                    className="mx-news-card"
                    style={{
                      display: "block", height: "100%", textDecoration: "none", color: "inherit",
                      background: C.cream, border: `1px solid ${C.goldLine}`, borderRadius: 18, overflow: "hidden",
                    }}
                  >
                    {n.cover && (
                      <img src={fileUrl(n, n.cover, "600x0")} alt="" loading="lazy"
                        style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }} />
                    )}
                    <div style={{ padding: "20px 22px 24px" }}>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: C.maroon, marginBottom: 8 }}>
                        {fmtDate(n.published_at)}
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 9px", letterSpacing: "-0.01em", lineHeight: 1.3 }}>{n.title}</h3>
                      {n.excerpt && <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: C.mute }}>{n.excerpt}</p>}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: 36 }}>
              <Link to="/janalyqtar" style={{ display: "inline-block", border: `1.5px solid ${C.maroon}`, color: C.maroon, borderRadius: 12, padding: "13px 28px", fontSize: 15.5, fontWeight: 700, textDecoration: "none" }}>
                Барлық жаңалықтар →
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
