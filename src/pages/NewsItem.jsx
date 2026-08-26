import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { pb, fileUrl } from "../lib/pb.js";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { sanitizeHtml } from "../lib/sanitize.js";
import { fmtDate } from "../lib/date.js";

export default function NewsItem() {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [state, setState] = useState("loading"); // loading | ok | missing

  useEffect(() => {
    let alive = true;
    pb.collection("news")
      .getFirstListItem(`slug = "${slug.replace(/"/g, "")}" && published = true`)
      .then((rec) => {
        if (!alive) return;
        setItem(rec);
        setState("ok");
        document.title = `${rec.title} — Maximum School`;
      })
      .catch(() => alive && setState("missing"));
    return () => {
      alive = false;
    };
  }, [slug]);

  const safeBody = useMemo(() => sanitizeHtml(item?.body), [item]);

  return (
    <>
      {/* тёмная полоса под прозрачной шапкой сайта + возврат к списку */}
      <div style={{ background: C.maroonDeep, padding: "104px 22px 34px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <Link
            to="/janalyqtar"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              color: "rgba(255,255,255,0.9)", textDecoration: "none", fontWeight: 600, fontSize: 14.5,
            }}
          >
            ← Жаңалықтар
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 22px 80px", minHeight: "40vh" }}>
        {state === "loading" && <p style={{ color: C.mute }}>Жүктелуде…</p>}

        {state === "missing" && (
          <>
            <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 12px" }}>Жаңалық табылмады</h1>
            <p style={{ color: C.mute, fontSize: 16, marginBottom: 24 }}>
              Мүмкін ол жойылған немесе әлі жарияланбаған.
            </p>
            <Link to="/janalyqtar" style={{ color: C.maroon, fontWeight: 700 }}>
              Барлық жаңалықтар →
            </Link>
          </>
        )}

        {state === "ok" && item && (
          <article>
            <div style={{ fontSize: 13.5, color: C.maroon, fontWeight: 700, marginBottom: 10 }}>
              {fmtDate(item.published_at)}
            </div>
            <h1
              style={{
                fontSize: "clamp(26px,4.5vw,40px)", fontWeight: 800,
                letterSpacing: "-0.025em", lineHeight: 1.15, margin: "0 0 16px",
              }}
            >
              {item.title}
            </h1>
            <div style={{ width: 56, height: 3, background: GOLD_GRAD, borderRadius: 2, marginBottom: 26 }} />

            {item.cover && (
              <img
                src={fileUrl(item, item.cover, "1000x0")}
                alt=""
                style={{
                  width: "100%", borderRadius: 16, display: "block", marginBottom: 28,
                  border: `1px solid ${C.line}`,
                }}
              />
            )}

            {item.excerpt && (
              <p style={{ fontSize: 18, lineHeight: 1.6, color: C.ink, fontWeight: 600, margin: "0 0 20px" }}>
                {item.excerpt}
              </p>
            )}

            {/* HTML прогнан через белый список тегов (см. lib/sanitize.js) */}
            <div className="nw-body" dangerouslySetInnerHTML={{ __html: safeBody }} />
          </article>
        )}
      </div>

      <style>{`
        .nw-body { font-size: 16.5px; line-height: 1.7; color: ${C.ink}; }
        .nw-body p { margin: 0 0 16px; }
        .nw-body h3, .nw-body h4 { margin: 26px 0 10px; font-weight: 800; letter-spacing: -0.01em; }
        .nw-body ul, .nw-body ol { margin: 0 0 16px; padding-left: 22px; }
        .nw-body li { margin-bottom: 7px; }
        .nw-body a { color: ${C.maroon}; text-decoration: underline; }
      `}</style>
    </>
  );
}
