import React from "react";
import { C, FONT } from "../lib/theme.js";

// ── Кнопки ──────────────────────────────────────────────────────────────────
const btnBase = {
  fontFamily: FONT,
  fontSize: 14.5,
  fontWeight: 700,
  borderRadius: 10,
  padding: "10px 18px",
  cursor: "pointer",
  border: "1px solid transparent",
  transition: "filter .15s, opacity .15s",
  whiteSpace: "nowrap",
};

const variants = {
  primary: { background: C.maroon, color: C.white },
  gold: { background: C.gold, color: C.ink },
  ghost: { background: "transparent", color: C.ink, border: `1px solid ${C.line}` },
  danger: { background: "transparent", color: C.danger, border: `1px solid ${C.danger}` },
};

export function Button({ variant = "primary", disabled, style, ...rest }) {
  return (
    <button
      {...rest}
      disabled={disabled}
      className="ad-btn"
      style={{
        ...btnBase,
        ...variants[variant],
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        ...style,
      }}
    />
  );
}

// ── Поля ввода ──────────────────────────────────────────────────────────────
const fieldStyle = {
  width: "100%",
  padding: "11px 13px",
  fontSize: 15,
  fontFamily: FONT,
  border: `1.5px solid ${C.line}`,
  borderRadius: 10,
  outline: "none",
  background: C.white,
  color: C.ink,
  boxSizing: "border-box",
};

export function Label({ children, hint }) {
  return (
    <span style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.mute, marginBottom: 6 }}>
      {children}
      {hint && <span style={{ fontWeight: 400, marginLeft: 6, opacity: 0.8 }}>{hint}</span>}
    </span>
  );
}

export function Field({ label, hint, error, children }) {
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      {label && <Label hint={hint}>{label}</Label>}
      {children}
      {error && <span style={{ display: "block", marginTop: 5, fontSize: 13, color: C.danger }}>{error}</span>}
    </label>
  );
}

export function Input({ style, ...rest }) {
  return <input {...rest} className="ad-inp" style={{ ...fieldStyle, ...style }} />;
}

export function Textarea({ rows = 6, style, ...rest }) {
  return <textarea {...rest} rows={rows} className="ad-inp" style={{ ...fieldStyle, resize: "vertical", ...style }} />;
}

export function Select({ children, style, ...rest }) {
  return (
    <select {...rest} className="ad-inp" style={{ ...fieldStyle, cursor: "pointer", ...style }}>
      {children}
    </select>
  );
}

export function Switch({ checked, onChange, label }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: "pointer", userSelect: "none" }}>
      <input
        type="checkbox"
        checked={!!checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 18, height: 18, accentColor: C.maroon, cursor: "pointer" }}
      />
      <span style={{ fontSize: 14.5, fontWeight: 600 }}>{label}</span>
    </label>
  );
}

/** Загрузка одной картинки с предпросмотром. value: File | url | null */
export function ImagePicker({ previewUrl, onPick, onClear, label = "Сурет" }) {
  const inputRef = React.useRef(null);
  return (
    <Field label={label} hint="JPG / PNG / WebP, 5 МБ дейін">
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 12,
            border: `1.5px dashed ${C.line}`,
            background: C.cream,
            overflow: "hidden",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {previewUrl ? (
            <img src={previewUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <span style={{ fontSize: 11, color: C.mute, textAlign: "center", padding: 6 }}>сурет жоқ</span>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onPick(f);
            }}
            style={{ display: "none" }}
          />
          <Button type="button" variant="ghost" onClick={() => inputRef.current?.click()}>
            Сурет таңдау
          </Button>
          {previewUrl && onClear && (
            <Button type="button" variant="danger" onClick={onClear} style={{ padding: "7px 14px", fontSize: 13 }}>
              Өшіру
            </Button>
          )}
        </div>
      </div>
    </Field>
  );
}

// ── Каркас страницы ─────────────────────────────────────────────────────────
export function Card({ children, style }) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.line}`,
        borderRadius: 16,
        padding: 22,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function PageHead({ title, count, action }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 22,
        flexWrap: "wrap",
      }}
    >
      <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", margin: 0 }}>
        {title}
        {typeof count === "number" && (
          <span style={{ marginLeft: 10, fontSize: 16, fontWeight: 600, color: C.mute }}>{count}</span>
        )}
      </h1>
      {action}
    </div>
  );
}

export function Empty({ children }) {
  return (
    <Card style={{ textAlign: "center", padding: "44px 22px", color: C.mute }}>
      <div style={{ fontSize: 15 }}>{children}</div>
    </Card>
  );
}

export function Spinner({ label = "Жүктелуде…" }) {
  return (
    <div style={{ padding: "40px 0", textAlign: "center", color: C.mute, fontSize: 15 }}>
      <div className="ad-spin" style={{ marginBottom: 12 }} />
      {label}
    </div>
  );
}

export function Notice({ kind = "info", children, onClose }) {
  const colors = {
    info: { bg: "rgba(201,162,39,0.12)", fg: C.goldDeep, bd: C.goldLine },
    ok: { bg: "rgba(46,125,79,0.10)", fg: C.ok, bd: "rgba(46,125,79,0.3)" },
    error: { bg: "rgba(179,38,30,0.09)", fg: C.danger, bd: "rgba(179,38,30,0.3)" },
  }[kind];
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        background: colors.bg,
        color: colors.fg,
        border: `1px solid ${colors.bd}`,
        borderRadius: 12,
        padding: "12px 15px",
        fontSize: 14.5,
        fontWeight: 600,
        marginBottom: 18,
      }}
    >
      <span style={{ flex: 1 }}>{children}</span>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Жабу"
          style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", fontSize: 16, lineHeight: 1 }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

/** Диалог подтверждения удаления. Закрывается по Escape и клику по фону. */
export function ConfirmDialog({ open, title, text, onConfirm, onCancel, busy }) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(10,4,4,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 22,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        style={{ background: C.white, borderRadius: 16, padding: 26, maxWidth: 420, width: "100%" }}
      >
        <h2 style={{ margin: "0 0 10px", fontSize: 19, fontWeight: 800 }}>{title}</h2>
        <p style={{ margin: "0 0 22px", fontSize: 15, color: C.mute, lineHeight: 1.5 }}>{text}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Button variant="ghost" onClick={onCancel} disabled={busy}>
            Болдырмау
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={busy}>
            {busy ? "Өшірілуде…" : "Өшіру"}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Глобальные стили админки (фокус, ховеры, спиннер). */
export function AdminStyles() {
  return (
    <style>{`
      .ad-btn:hover:not(:disabled) { filter: brightness(0.95); }
      .ad-inp:focus { border-color: ${C.maroon} !important; }
      .ad-btn:focus-visible, .ad-inp:focus-visible, .ad-link:focus-visible {
        outline: 2px solid ${C.gold}; outline-offset: 2px;
      }
      .ad-spin {
        width: 26px; height: 26px; margin: 0 auto; border-radius: 50%;
        border: 3px solid ${C.line}; border-top-color: ${C.maroon};
        animation: ad-rot .8s linear infinite;
      }
      @keyframes ad-rot { to { transform: rotate(360deg); } }
      .ad-row:hover { background: ${C.cream}; }
      @media (prefers-reduced-motion: reduce) {
        .ad-spin { animation-duration: 2s; }
      }
    `}</style>
  );
}
