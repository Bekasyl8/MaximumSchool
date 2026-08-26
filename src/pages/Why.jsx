import React from "react";
import { Link } from "react-router-dom";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { T } from "../content.js";
import { Icon, Reveal } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

export default function Why() {
  return (
    <>
      <PageHero eyebrow={T.whySub} title={T.whyTitle} sub={T.lede} />

      <section style={{ padding: "78px 22px", background: C.white }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 22 }}>
            {T.why.map((w, i) => (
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

          {/* переход к следующему шагу */}
          <Reveal delay={200}>
            <div style={{ textAlign: "center", marginTop: 56 }}>
              <Link to="/bailanys" className="mx-gold-btn" style={{ display: "inline-block", background: GOLD_GRAD, color: C.ink, borderRadius: 12, padding: "16px 34px", fontSize: 16, fontWeight: 700, textDecoration: "none", boxShadow: "0 6px 20px rgba(201,162,39,0.28)" }}>
                {T.ctaPrimary}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
