import React from "react";
import { Link, useParams } from "react-router-dom";
import { fileUrl } from "../lib/pb.js";
import { useRecords, useDocCounts } from "../lib/useRecords.js";
import { C, GOLD_GRAD } from "../lib/theme.js";
import { Icon, Reveal } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

const isPdf = (name) => /\.pdf$/i.test(name || "");

/** Одна строка-документ: иконка, название, примечание и кнопка открытия. */
function DocRow({ doc }) {
  const href = fileUrl(doc, doc.file);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mx-doc"
      style={{
        display: "flex", alignItems: "center", gap: 16,
        padding: "18px 20px", textDecoration: "none", color: "inherit",
        background: C.white, border: `1px solid ${C.line}`, borderRadius: 14,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          flexShrink: 0, width: 44, height: 44, borderRadius: 11,
          background: "rgba(201,162,39,0.14)", border: `1px solid ${C.goldLine}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, fontWeight: 800, color: C.goldDeep, letterSpacing: "0.02em",
        }}
      >
        {isPdf(doc.file) ? "PDF" : "IMG"}
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: "block", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>
          {doc.title}
        </span>
        {doc.note && (
          <span style={{ display: "block", fontSize: 13.5, color: C.mute, marginTop: 3 }}>{doc.note}</span>
        )}
      </span>
      <span style={{ flexShrink: 0, color: C.maroon, fontWeight: 700, fontSize: 14.5 }}>Ашу →</span>
    </a>
  );
}

/** /mektep-turaly — все разделы документов. */
export function DocsIndex() {
  const sections = useRecords("doc_sections", "sort_order");
  const counts = useDocCounts();

  const countFor = (id) => counts?.[id] ?? 0;

  return (
    <>
      <PageHero
        eyebrow="Ресми ақпарат"
        title="Мектеп туралы"
        sub="Мектептің ресми құжаттары: лицензия, жарғы, есептер және ережелер."
      />

      <section style={{ padding: "70px 22px", background: C.cream, minHeight: "40vh" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          {sections === null ? (
            <p style={{ textAlign: "center", color: C.mute }}>Жүктелуде…</p>
          ) : sections.length === 0 ? (
            <p style={{ textAlign: "center", color: C.mute }}>Құжаттар әзірге жүктелмеген.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18 }}>
              {sections.map((s, i) => (
                <Reveal key={s.id} delay={i * 80}>
                  <Link
                    to={`/mektep-turaly/${s.slug}`}
                    className="mx-news-card"
                    style={{
                      display: "block", height: "100%", textDecoration: "none", color: "inherit",
                      background: C.white, border: `1px solid ${C.goldLine}`, borderRadius: 18, padding: "26px 24px",
                    }}
                  >
                    <div style={{
                      width: 50, height: 50, borderRadius: 13, background: "rgba(201,162,39,0.14)",
                      border: `1px solid ${C.goldLine}`, display: "flex", alignItems: "center",
                      justifyContent: "center", marginBottom: 16,
                    }}>
                      <Icon name="check" color={C.gold} />
                    </div>
                    <h2 style={{ fontSize: 19, fontWeight: 800, margin: "0 0 8px", letterSpacing: "-0.01em" }}>
                      {s.title}
                    </h2>
                    {s.description && (
                      <p style={{ margin: "0 0 14px", fontSize: 14.5, lineHeight: 1.55, color: C.mute }}>
                        {s.description}
                      </p>
                    )}
                    <span style={{ color: C.maroon, fontWeight: 700, fontSize: 14.5 }}>
                      {countFor(s.id)} құжат →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/** /mektep-turaly/:slug — документы одного раздела. */
export default function DocsSection() {
  const { slug } = useParams();
  const sections = useRecords("doc_sections", "sort_order");
  const section = sections?.find((s) => s.slug === slug);

  // Просим у сервера только документы этого раздела: качать весь архив,
  // чтобы показать одну страницу, незачем.
  const docs = useRecords(
    section ? "documents" : "",
    "sort_order",
    0,
    "",
    section ? `section = "${section.id}"` : ""
  );

  const list = docs ?? [];
  const loading = sections === null || (section && docs === null);

  if (loading) {
    return (
      <>
        <PageHero eyebrow="Ресми ақпарат" title="Мектеп туралы" />
        <section style={{ padding: "70px 22px", background: C.cream, minHeight: "40vh" }}>
          <p style={{ textAlign: "center", color: C.mute }}>Жүктелуде…</p>
        </section>
      </>
    );
  }

  if (!section) {
    return (
      <>
        <PageHero eyebrow="Ресми ақпарат" title="Бөлім табылмады" />
        <section style={{ padding: "70px 22px", background: C.cream, minHeight: "40vh", textAlign: "center" }}>
          <p style={{ color: C.mute, marginBottom: 20 }}>Мүмкін ол өшірілген немесе әлі жарияланбаған.</p>
          <Link to="/mektep-turaly" style={{ color: C.maroon, fontWeight: 700, textDecoration: "none" }}>
            Барлық бөлімдер →
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow="Мектеп туралы" title={section.title} sub={section.description} />

      <section style={{ padding: "60px 22px 80px", background: C.cream, minHeight: "40vh" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Link
            to="/mektep-turaly"
            style={{ display: "inline-block", marginBottom: 26, color: C.maroon, fontWeight: 700, fontSize: 14.5, textDecoration: "none" }}
          >
            ← Барлық бөлімдер
          </Link>

          {list.length === 0 ? (
            <p style={{ color: C.mute }}>Бұл бөлімде әзірге құжат жоқ.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {list.map((d, i) => (
                <Reveal key={d.id} delay={Math.min(i, 6) * 60}>
                  <DocRow doc={d} />
                </Reveal>
              ))}
            </div>
          )}

          <p style={{ marginTop: 30, fontSize: 13.5, color: C.mute, lineHeight: 1.6 }}>
            Құжат ашылмаса, оны компьютерге жүктеп алып қараңыз. Сұрақтар болса —{" "}
            <Link to="/bailanys" style={{ color: C.maroon, fontWeight: 600 }}>бізге хабарласыңыз</Link>.
          </p>
        </div>
      </section>

      <style>{`
        .mx-doc { transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
        .mx-doc:hover {
          transform: translateY(-2px);
          border-color: ${C.goldLine};
          box-shadow: 0 12px 30px rgba(27,20,16,0.10);
        }
      `}</style>
    </>
  );
}
