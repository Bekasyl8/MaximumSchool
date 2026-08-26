import React from "react";
import { useRecords } from "../lib/useRecords.js";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { T } from "../content.js";
import { Icon, Reveal } from "../components/ui.jsx";
import { RewardCard } from "../components/cards.jsx";
import PageHero from "../components/PageHero.jsx";
import ResultsMarquee from "../components/ResultsMarquee.jsx";

export default function Results() {
  const results = useRecords("results", "sort_order");

  return (
    <>
      <PageHero eyebrow="Нағыз нәтижелер" title="Нәтижелер" sub={T.rewardSub} />

      {/* ── постеры выпускников ── */}
      <section style={{ padding: "70px 0", background: `linear-gradient(180deg, ${C.maroonInk} 0%, ${C.maroon} 100%)`, overflow: "hidden" }}>
        <div style={{ textAlign: "center", padding: "0 22px", marginBottom: 42 }}>
          <Reveal>
            <h2 style={{ color: C.white, fontSize: "clamp(24px,3.4vw,36px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 14px" }}>
              Оқушыларымыздың ҰБТ баллдары
            </h2>
            <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto" }} />
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 15, marginTop: 18 }}>
              Толық көру үшін постерді басыңыз
            </p>
          </Reveal>
        </div>

        {results === null ? (
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.6)" }}>Жүктелуде…</p>
        ) : results.length === 0 ? (
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.6)" }}>Нәтижелер әзірге қосылмаған.</p>
        ) : (
          <ResultsMarquee results={results} />
        )}
      </section>

      {/* ── денежные награды ── */}
      <section style={{ padding: "84px 22px", background: C.maroonInk, color: C.white, position: "relative", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", top: 30, left: "50%", transform: "translateX(-50%)", opacity: 0.07 }}>
          <Icon name="trophy" size={320} color={C.gold} />
        </div>
        <div style={{ position: "relative", maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <Icon name="trophy" size={48} color={C.gold} />
            <h2 style={{ fontSize: "clamp(24px,3.6vw,38px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "16px 0 14px" }}>{T.rewardTitle}</h2>
            <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "0 auto 18px" }} />
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.78)", maxWidth: 560, margin: "0 auto 46px", lineHeight: 1.55 }}>{T.rewardSub}</p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18, maxWidth: 760, margin: "0 auto", alignItems: "stretch" }}>
            {T.rewards.map((r, i) => (
              <RewardCard
                key={i}
                score={r.score}
                prize={r.prize}
                featured={i === T.rewards.length - 1}
                badge="ең жоғары"
                delay={i * 120}
              />
            ))}
          </div>

          <Reveal delay={300}>
            <p style={{ marginTop: 46, fontStyle: "italic", fontSize: 17, color: C.goldLight, maxWidth: 600, marginLeft: "auto", marginRight: "auto", lineHeight: 1.55 }}>
              {T.rewardQuote}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
