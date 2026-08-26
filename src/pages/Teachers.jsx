import React, { useState } from "react";
import { fileUrl } from "../lib/pb.js";
import { useRecords } from "../lib/useRecords.js";
import { C } from "../lib/theme.js";
import { T } from "../content.js";
import { TeacherCard } from "../components/cards.jsx";
import PageHero from "../components/PageHero.jsx";
import TeacherModal from "../components/TeacherModal.jsx";

/** Есть ли что показывать в подробной карточке. */
const hasDetails = (t) =>
  Boolean(t.quote || t.education || t.experience || t.achievement || t.achievement_value);

export default function Teachers() {
  const teachers = useRecords("teachers", "sort_order");
  const [active, setActive] = useState(null);

  return (
    <>
      <PageHero
        eyebrow={T.teachSub}
        title={T.teachTitle}
        sub="Шетелдік тәжірибесі бар, «Болашақ» түлектері және Nazarbayev University магистрлері."
      />

      <section style={{ padding: "78px 22px", background: `linear-gradient(180deg, ${C.white} 0%, ${C.cream} 100%)`, minHeight: "40vh" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          {teachers === null ? (
            <p style={{ textAlign: "center", color: C.mute }}>Жүктелуде…</p>
          ) : teachers.length === 0 ? (
            <p style={{ textAlign: "center", color: C.mute }}>Ұстаздар тізімі әзірге толтырылмаған.</p>
          ) : (
            <div className="mx-teachers" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 24 }}>
              {teachers.map((p, i) => (
                <TeacherCard
                  key={p.id}
                  name={p.name}
                  role={p.role}
                  tag={p.tag}
                  photo={p.photo ? fileUrl(p, p.photo, "500x500") : null}
                  delay={Math.min(i, 4) * 70}
                  onClick={() => setActive(p)}
                  hasDetails={hasDetails(p)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <TeacherModal teacher={active} onClose={() => setActive(null)} />
    </>
  );
}
