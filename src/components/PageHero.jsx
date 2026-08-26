import React from "react";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { Reveal } from "./ui.jsx";

/**
 * Тёмная шапка внутренней страницы.
 *
 * Нужна не только для красоты: шапка сайта прозрачная и с белым текстом,
 * поэтому под ней всегда должен быть тёмный фон — иначе на светлой странице
 * навигация станет нечитаемой.
 */
export default function PageHero({ eyebrow, title, sub }) {
  return (
    <section
      style={{
        position: "relative",
        background: `linear-gradient(160deg, ${C.maroonDeep} 0%, ${C.maroonInk} 100%)`,
        color: C.white,
        padding: "142px 22px 62px",
        overflow: "hidden",
      }}
    >
      {/* декоративное золотое кольцо */}
      <svg width="360" height="360" viewBox="0 0 360 360" aria-hidden="true"
        style={{ position: "absolute", top: -130, right: -90, pointerEvents: "none" }}>
        <circle cx="180" cy="180" r="165" fill="none" stroke={C.goldLight} strokeOpacity="0.28" strokeWidth="30" />
      </svg>

      <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          {eyebrow && (
            <div style={{ color: C.goldLight, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", marginBottom: 14 }}>
              {eyebrow.toUpperCase()}
            </div>
          )}
          <h1 style={{ fontSize: "clamp(30px,5vw,52px)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0, lineHeight: 1.1 }}>
            {title}
          </h1>
          <div style={{ width: 62, height: 3, background: GOLD_GRAD, borderRadius: 2, margin: "20px auto 0" }} />
          {sub && (
            <p style={{ maxWidth: 620, margin: "22px auto 0", fontSize: "clamp(15px,1.8vw,18px)", lineHeight: 1.6, color: "rgba(255,255,255,0.82)" }}>
              {sub}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
