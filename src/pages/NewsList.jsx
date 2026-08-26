import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { pb, fileUrl } from "../lib/pb.js";
import { C } from "../lib/theme.js";
import { fmtDate } from "../lib/date.js";
import PageHero from "../components/PageHero.jsx";

export default function NewsList() {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pb.collection("news")
      .getFullList({ filter: "published = true", sort: "-published_at" })
      .then(setItems)
      .catch(() => setFailed(true));
  }, []);

  return (
    <>
      <PageHero eyebrow="Мектеп өмірі" title="Жаңалықтар" />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "56px 22px 80px", minHeight: "36vh" }}>
        {failed ? (
          <p style={{ color: C.mute, fontSize: 16 }}>Жаңалықтарды жүктеу мүмкін болмады.</p>
        ) : items === null ? (
          <p style={{ color: C.mute, fontSize: 16 }}>Жүктелуде…</p>
        ) : items.length === 0 ? (
          <p style={{ color: C.mute, fontSize: 16 }}>Әзірге жаңалық жоқ.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {items.map((n) => (
              <Link
                key={n.id}
                to={`/janalyqtar/${n.slug}`}
                className="nw-card"
                style={{
                  display: "grid",
                  gridTemplateColumns: n.cover ? "200px 1fr" : "1fr",
                  gap: 20,
                  alignItems: "center",
                  textDecoration: "none",
                  color: "inherit",
                  background: C.cream,
                  border: `1px solid ${C.goldLine}`,
                  borderRadius: 16,
                  overflow: "hidden",
                  padding: 16,
                }}
              >
                {n.cover && (
                  <img
                    src={fileUrl(n, n.cover, "500x0")}
                    alt=""
                    loading="lazy"
                    style={{
                      width: "100%", aspectRatio: "4 / 3", objectFit: "cover",
                      borderRadius: 11, display: "block",
                    }}
                  />
                )}
                <div>
                  <div style={{ fontSize: 13, color: C.maroon, fontWeight: 700, marginBottom: 7 }}>
                    {fmtDate(n.published_at)}
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 8px", letterSpacing: "-0.015em" }}>
                    {n.title}
                  </h2>
                  {n.excerpt && (
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: C.mute }}>{n.excerpt}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .nw-card { transition: transform .25s ease, box-shadow .25s ease; }
        .nw-card:hover { transform: translateY(-3px); box-shadow: 0 14px 34px rgba(27,20,16,0.12); }
        .nw-card:focus-visible { outline: 2px solid ${C.gold}; outline-offset: 3px; }
        @media (max-width: 620px) {
          .nw-card { grid-template-columns: 1fr !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .nw-card { transition: none; }
        }
      `}</style>
    </>
  );
}
