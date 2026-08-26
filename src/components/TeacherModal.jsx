import React, { useEffect, useRef } from "react";
import { fileUrl } from "../lib/pb.js";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { Icon } from "./ui.jsx";

/** Многострочное поле из админки → массив непустых строк. */
const lines = (value) =>
  String(value ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

/** Блок «БІЛІМІ» / «ТӘЖІРИБЕСІ» — заголовок с иконкой и список строк. */
function InfoBlock({ icon, title, items }) {
  if (!items.length) return null;
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span style={{
          width: 34, height: 34, borderRadius: 999, flexShrink: 0,
          background: C.maroon, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name={icon} size={18} color={C.white} />
        </span>
        <span style={{
          background: C.maroon, color: C.white, borderRadius: 999,
          padding: "6px 16px", fontSize: 12.5, fontWeight: 800, letterSpacing: "0.06em",
        }}>
          {title}
        </span>
      </div>
      <ul style={{ margin: 0, padding: "0 0 0 4px", listStyle: "none" }}>
        {items.map((t, i) => (
          <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 7 }}>
            <span aria-hidden="true" style={{ color: C.maroon, fontSize: 16, lineHeight: 1.4 }}>•</span>
            <span style={{ fontSize: 15.5, lineHeight: 1.5, color: C.ink }}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Подробная карточка педагога. Открывается по клику на плитку в списке.
 * Пустые поля просто не показываются — директор заполняет что хочет.
 */
export default function TeacherModal({ teacher, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!teacher) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [teacher, onClose]);

  if (!teacher) return null;

  const photo = teacher.photo ? fileUrl(teacher, teacher.photo, "800x0") : null;
  const education = lines(teacher.education);
  const experience = lines(teacher.experience);
  const hasAchievement = Boolean(teacher.achievement || teacher.achievement_value);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={teacher.name}
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 120,
        background: "rgba(10,4,4,0.86)",
        backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
        display: "flex", alignItems: "flex-start", justifyContent: "center",
        padding: "28px 18px", overflowY: "auto", animation: "mx-fade .25s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-tmodal"
        style={{
          position: "relative", width: "100%", maxWidth: 860,
          background: C.white, borderRadius: 22, overflow: "hidden",
          boxShadow: "0 30px 90px rgba(0,0,0,0.5)",
        }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Жабу"
          style={{
            position: "absolute", top: 14, right: 14, zIndex: 3,
            width: 42, height: 42, borderRadius: 999, cursor: "pointer",
            background: "rgba(255,255,255,0.9)", border: `1px solid ${C.line}`,
            color: C.ink, fontSize: 20, lineHeight: 1,
          }}
        >
          ✕
        </button>

        {/* шапка: фото слева, имя и цитата справа */}
        <div className="mx-tmodal-head" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{
            position: "relative", minHeight: 320,
            background: photo ? C.cream : `linear-gradient(150deg, ${C.maroon}, ${C.maroonDeep})`,
          }}>
            {photo ? (
              <img
                src={photo}
                alt={teacher.name}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="cap" size={56} color={C.goldLight} />
              </div>
            )}
          </div>

          <div style={{ padding: "36px 32px 30px", background: C.cream }}>
            <h2 style={{
              fontSize: "clamp(23px,3.2vw,32px)", fontWeight: 800,
              letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 14px", textTransform: "uppercase",
            }}>
              {teacher.name}
            </h2>

            <div style={{
              display: "inline-block", background: C.maroon, color: C.white,
              borderRadius: 10, padding: "9px 16px", fontSize: 13, fontWeight: 800,
              letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 1.35,
            }}>
              {teacher.role}
            </div>

            {teacher.tag && (
              <div style={{
                display: "inline-block", marginLeft: 8, background: GOLD_GRAD, color: C.maroonInk,
                borderRadius: 10, padding: "9px 14px", fontSize: 12.5, fontWeight: 800,
              }}>
                {teacher.tag}
              </div>
            )}

            {teacher.quote && (
              <div style={{ marginTop: 24 }}>
                <div aria-hidden="true" style={{ color: C.maroon, fontSize: 44, lineHeight: 0.7, fontWeight: 800 }}>“</div>
                <p style={{
                  margin: "10px 0 0", fontSize: 15.5, lineHeight: 1.6,
                  color: C.mute, fontStyle: "italic",
                }}>
                  {teacher.quote}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* блоки с информацией */}
        {(education.length > 0 || experience.length > 0 || hasAchievement) && (
          <div style={{ padding: "32px" }}>
            <InfoBlock icon="cap" title="БІЛІМІ" items={education} />
            <InfoBlock icon="chart" title="ТӘЖІРИБЕСІ" items={experience} />

            {hasAchievement && (
              <div style={{
                background: C.cream, border: `1px solid ${C.goldLine}`,
                borderRadius: 16, padding: "22px 24px",
              }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{
                    width: 34, height: 34, borderRadius: 999, flexShrink: 0,
                    background: C.maroon, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon name="trophy" size={18} color={C.white} />
                  </span>
                  <span style={{
                    background: C.maroon, color: C.white, borderRadius: 999,
                    padding: "6px 16px", fontSize: 12.5, fontWeight: 800, letterSpacing: "0.06em",
                  }}>
                    ҮЗДІК НӘТИЖЕСІ
                  </span>
                </div>
                {teacher.achievement && (
                  <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.55, color: C.ink }}>
                    {teacher.achievement}
                  </p>
                )}
                {teacher.achievement_value && (
                  <div style={{
                    marginTop: 8, fontSize: "clamp(38px,6vw,60px)", fontWeight: 800,
                    letterSpacing: "-0.04em", lineHeight: 1,
                    background: `linear-gradient(180deg, ${C.red}, ${C.maroonInk})`,
                    WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    {teacher.achievement_value}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 720px) {
          .mx-tmodal-head { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
