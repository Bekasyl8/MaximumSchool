import React, { useEffect, useRef, useState } from "react";
import { C } from "../lib/theme.js";

// маленький набор инлайн-иконок (без библиотек)
export const Icon = ({ name, size = 26, color = C.maroon }) => {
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
export function SocialLink({ href, label, size = 40, children }) {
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
export const Logo = ({ size = 44, light = false }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.28) }}>
    <img
      src="/assets/maximum-icon.png"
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
export function useCountUp(target, run) {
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
  return `${val.toLocaleString("kk-KZ")}${suffix}`;
}

// появление блока при прокрутке
export function Reveal({ children, delay = 0, style }) {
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

// поле формы заявки
export function Field({ label, value, onChange, placeholder, name, type = "text", inputMode, autoComplete }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.mute, marginBottom: 7 }}>{label}</span>
      <input
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "12px 14px", fontSize: 15, fontFamily: "inherit",
          border: `1.5px solid ${C.line}`, borderRadius: 10, outline: "none",
          background: C.white, color: C.ink, transition: "border-color .15s",
          boxSizing: "border-box",
        }}
        onFocus={(e) => (e.target.style.borderColor = C.maroon)}
        onBlur={(e) => (e.target.style.borderColor = C.line)}
      />
    </label>
  );
}

// заголовок секции: надзаголовок + h2 + золотая черта
export function SectionTitle({ eyebrow, title, sub, onDark = false, align = "center" }) {
  return (
    <div style={{ textAlign: align, marginBottom: 46 }}>
      {eyebrow && (
        <div style={{ color: onDark ? C.goldLight : C.maroon, fontWeight: 700, fontSize: 13.5, letterSpacing: "0.1em", marginBottom: 12 }}>
          {eyebrow.toUpperCase()}
        </div>
      )}
      <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 16px", color: onDark ? C.white : C.ink }}>
        {title}
      </h2>
      <div style={{ width: 56, height: 3, background: "linear-gradient(135deg,#E8C766,#C9A227 48%,#9A7B16)", borderRadius: 2, margin: align === "center" ? "0 auto" : 0 }} />
      {sub && (
        <p style={{ fontSize: 17, color: onDark ? "rgba(255,255,255,0.78)" : C.mute, maxWidth: 620, margin: align === "center" ? "18px auto 0" : "18px 0 0", lineHeight: 1.55 }}>
          {sub}
        </p>
      )}
    </div>
  );
}
