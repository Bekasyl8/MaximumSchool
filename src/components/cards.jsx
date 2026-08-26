import React, { useState } from "react";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { Icon, Reveal, useCountUp } from "./ui.jsx";

// цифра статистики с анимацией счётчика
export function StatCard({ n, l, run, delay, onDark }) {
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
export function RewardCard({ score, prize, featured, badge, delay }) {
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

// светлая карточка преподавателя: фото сверху + имя и предмет снизу.
// Если передан onClick — карточка становится кнопкой и открывает подробности.
export function TeacherCard({ name, role, tag, photo, delay, onClick, hasDetails }) {
  const [hover, setHover] = useState(false);
  const [imgOk, setImgOk] = useState(Boolean(photo));
  const hasPhoto = photo && imgOk;
  const clickable = typeof onClick === "function";
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={clickable ? onClick : undefined}
        onKeyDown={clickable ? (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); }
        } : undefined}
        role={clickable ? "button" : undefined}
        tabIndex={clickable ? 0 : undefined}
        aria-label={clickable ? `${name} — толығырақ` : undefined}
        style={{
          background: C.white,
          borderRadius: 18,
          overflow: "hidden",
          border: `1px solid ${C.line}`,
          height: "100%",
          cursor: clickable ? "pointer" : "default",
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
          {tag && (
            <div style={{ position: "absolute", top: 12, left: 12, fontSize: 11.5, fontWeight: 700, color: C.maroonInk, background: GOLD_GRAD, borderRadius: 999, padding: "5px 12px", boxShadow: "0 3px 10px rgba(0,0,0,0.16)" }}>{tag}</div>
          )}
        </div>

        {/* подпись */}
        <div style={{ padding: "16px 18px 18px" }}>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.01em", color: C.ink }}>{name}</div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: C.maroon, marginTop: 4 }}>{role}</div>
          {clickable && hasDetails && (
            <div style={{
              marginTop: 10, fontSize: 13, fontWeight: 700,
              color: hover ? C.maroon : C.mute, transition: "color .2s ease",
            }}>
              Толығырақ →
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
