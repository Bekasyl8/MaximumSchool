import React from "react";
import { Link } from "react-router-dom";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { T } from "../content.js";
import { Icon, Reveal } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

export default function Program() {
  return (
    <>
      <PageHero
        eyebrow={T.progSub}
        title={T.progTitle}
        sub="10–11 сынып оқушыларына арналған жүйелі дайындық бағдарламасы."
      />

      <section style={{ padding: "78px 22px", background: C.cream }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }} className="mx-split">
          <Reveal>
            <div>
              <h2 style={{ fontSize: "clamp(24px,3.4vw,34px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 26px" }}>
                Бағдарламаға не кіреді
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {T.prog.map((p, i) => (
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
              <div aria-hidden="true" style={{ position: "absolute", top: -50, right: -50, width: 180, height: 180, borderRadius: "50%", border: "24px solid rgba(201,162,39,0.10)" }} />
              <div style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em" }}>10–11 сыныптар</div>
              <div style={{ fontSize: "clamp(40px,6vw,64px)", fontWeight: 800, lineHeight: 1, margin: "14px 0 8px", letterSpacing: "-0.03em" }}>
                130<span style={{ background: GOLD_GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>+</span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>балл — мақсат</div>
              <div style={{ height: 1, background: C.goldLine, margin: "26px 0" }} />
              <Link to="/bailanys" className="mx-gold-btn" style={{ display: "block", textAlign: "center", background: GOLD_GRAD, color: C.ink, borderRadius: 12, padding: "14px 24px", fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
                {T.ctaPrimary}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
