import React, { useEffect, useRef, useState } from "react";
import { fileUrl } from "../lib/pb.js";
import { C } from "../lib/theme.js";

/**
 * Бегущая лента постеров с реальными результатами ҰБТ.
 * Клик по постеру открывает его крупно (лайтбокс).
 */
export default function ResultsMarquee({ results }) {
  const [lightbox, setLightbox] = useState(null);
  const closeRef = useRef(null);

  // Закрытие по Escape, блокировка прокрутки фона и фокус на кнопке закрытия.
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox]);

  if (!results || results.length === 0) return null;

  // Длительность считаем от числа постеров, иначе при большом архиве
  // лента разгоняется до нечитаемой скорости: путь растёт, а время нет.
  const duration = Math.max(20, results.length * 4);

  return (
    <>
      <div className="mx-marquee">
        {/* список дублируется, чтобы лента прокручивалась бесшовно */}
        <div className="mx-marquee-track" style={{ animationDuration: `${duration}s` }}>
          {results.concat(results).map((r, i) => (
            <button
              key={`${r.id}-${i}`}
              className="mx-result-card"
              onClick={() => setLightbox(r)}
              aria-label={`${r.student_name} — ${r.score} балл`}
            >
              <img
                src={fileUrl(r, r.poster, "480x0")}
                alt={`${r.student_name} — ҰБТ ${r.score} балл`}
                loading="lazy"
                draggable="false"
              />
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.student_name} — ${lightbox.score} балл`}
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed", inset: 0, zIndex: 100, background: "rgba(10,4,4,0.9)",
            backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            gap: 16, padding: 28, cursor: "zoom-out", animation: "mx-fade .25s ease",
          }}
        >
          <img
            src={fileUrl(lightbox, lightbox.poster)}
            alt={`${lightbox.student_name} — ҰБТ ${lightbox.score} балл`}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "92vw", maxHeight: "78vh", borderRadius: 16, boxShadow: "0 30px 90px rgba(0,0,0,0.6)", cursor: "default" }}
          />
          <div style={{ color: C.white, textAlign: "center" }}>
            <div style={{ fontSize: 19, fontWeight: 800 }}>{lightbox.student_name}</div>
            <div style={{ fontSize: 14.5, color: C.goldLight, marginTop: 4 }}>
              {lightbox.score} балл{lightbox.subjects ? ` · ${lightbox.subjects}` : ""}
              {lightbox.year ? ` · ${lightbox.year}` : ""}
            </div>
          </div>
          <button
            ref={closeRef}
            onClick={() => setLightbox(null)}
            aria-label="Жабу"
            style={{
              position: "absolute", top: 20, right: 24, width: 46, height: 46, borderRadius: 999,
              background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.32)",
              color: "#fff", fontSize: 22, cursor: "pointer", lineHeight: 1, backdropFilter: "blur(4px)",
            }}
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
