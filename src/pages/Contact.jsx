import React, { useState } from "react";
import { pb } from "../lib/pb.js";
import { leadWhatsAppLink } from "../lib/config.js";
import { C } from "../lib/theme.js";
import { T } from "../content.js";
import { Field, Icon, Reveal } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", klass: "10" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formErr, setFormErr] = useState("");
  const [waLink, setWaLink] = useState(null);

  const submit = async (e) => {
    e?.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();

    if (name.length < 2) return setFormErr("Аты-жөніңізді толық жазыңыз.");
    // Казахстанский номер: 11 цифр, начинается с 7 или 8.
    const digits = phone.replace(/\D/g, "");
    if (!/^[78]\d{10}$/.test(digits)) {
      return setFormErr("Телефон нөмірін дұрыс енгізіңіз. Мысалы: +7 705 520 76 10");
    }

    const normalized = `+7${digits.slice(1)}`;
    setFormErr("");
    setSending(true);
    try {
      // 1) Сохраняем заявку — она не потеряется, даже если WhatsApp не откроется.
      await pb.collection("leads").create({ name, phone: normalized, klass: form.klass, status: "new" });

      // 2) Готовое сообщение в WhatsApp школы. Отправляет сам посетитель:
      //    сервер писать в WhatsApp не может без Business Cloud API.
      const link = leadWhatsAppLink({ name, phone: normalized, klass: form.klass });
      setWaLink(link);
      setSent(true);
      window.open(link, "_blank", "noopener,noreferrer");
    } catch {
      setFormErr("Өтінімді жіберу мүмкін болмады. Бізге тікелей қоңырау шалыңыз.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHero eyebrow={T.contactSub} title={T.contactTitle} />

      <section style={{ padding: "78px 22px", background: C.cream }}>
        <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }} className="mx-split">
          <Reveal>
            <div>
              <h2 style={{ fontSize: "clamp(24px,3.4vw,34px)", fontWeight: 800, letterSpacing: "-0.025em", margin: "0 0 14px" }}>
                Байланыс
              </h2>
              <p style={{ fontSize: 17, color: C.mute, margin: "0 0 30px", lineHeight: 1.55 }}>{T.contactSub}</p>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 18 }}>
                <Icon name="pin" size={22} color={C.gold} />
                <span style={{ fontSize: 16, fontWeight: 500 }}>{T.addr}</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 18 }}>
                <Icon name="clock" size={22} color={C.gold} />
                <span style={{ fontSize: 16, fontWeight: 500 }}>{T.workHours}</span>
              </div>
              <a href={`tel:${T.phone.replace(/[^+\d]/g, "")}`} style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none", color: C.ink }}>
                <Icon name="phone" size={22} color={C.gold} />
                <span style={{ fontSize: 20, fontWeight: 700 }}>{T.phone}</span>
              </a>
              <a href="https://wa.me/77055207610" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 26, color: C.maroon, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
                WhatsApp →
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div style={{ background: C.white, borderRadius: 20, padding: "32px 30px", border: `1px solid ${C.line}` }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "34px 10px" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(201,162,39,0.16)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                    <Icon name="check" size={30} color={C.goldDeep} />
                  </div>
                  <p style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{T.formDone}</p>
                  {waLink && (
                    <>
                      <p style={{ fontSize: 14.5, color: C.mute, margin: "14px 0 18px", lineHeight: 1.5 }}>
                        WhatsApp ашылмаса, төмендегі батырманы басыңыз.
                      </p>
                      <a href={waLink} target="_blank" rel="noopener noreferrer"
                        style={{ display: "inline-block", background: C.maroon, color: C.white, borderRadius: 12, padding: "13px 26px", fontSize: 15.5, fontWeight: 700, textDecoration: "none" }}>
                        WhatsApp арқылы жіберу
                      </a>
                    </>
                  )}
                </div>
              ) : (
                <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {formErr && (
                    <div role="alert" style={{
                      background: "rgba(179,38,30,0.08)", color: "#B3261E", borderRadius: 10,
                      border: "1px solid rgba(179,38,30,0.28)", padding: "11px 14px",
                      fontSize: 14, fontWeight: 600, lineHeight: 1.45,
                    }}>
                      {formErr}
                    </div>
                  )}
                  <Field label={T.formName} name="name" autoComplete="name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                  <Field label={T.formPhone} name="tel" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+7 ___ ___ __ __" />
                  <div>
                    <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.mute, marginBottom: 7 }}>{T.formClass}</span>
                    <div style={{ display: "flex", gap: 10 }} role="group" aria-label={T.formClass}>
                      {["10", "11"].map((k) => (
                        <button key={k} type="button" aria-pressed={form.klass === k} onClick={() => setForm({ ...form, klass: k })} style={{
                          flex: 1, padding: "11px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontSize: 15, fontWeight: 600,
                          border: `1.5px solid ${form.klass === k ? C.maroon : C.line}`,
                          background: form.klass === k ? "rgba(126,26,32,0.06)" : C.white,
                          color: form.klass === k ? C.maroon : C.mute,
                          transition: "all .15s",
                        }}>{k} сынып</button>
                      ))}
                    </div>
                  </div>
                  <button type="submit" disabled={sending} style={{
                    background: C.maroon, color: C.white, border: "none", borderRadius: 12, padding: "15px",
                    fontSize: 16, fontWeight: 700, cursor: sending ? "wait" : "pointer", fontFamily: "inherit",
                    marginTop: 6, opacity: sending ? 0.6 : 1,
                  }}>
                    {sending ? "Жіберілуде…" : T.formSubmit}
                  </button>
                  <p style={{ fontSize: 12.5, color: C.mute, margin: 0, lineHeight: 1.5, textAlign: "center" }}>
                    Батырманы басу арқылы дербес деректеріңізді өңдеуге келісім бересіз.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── КАРТА ── */}
      <section style={{ background: C.ink, color: "rgba(255,255,255,0.7)", padding: "72px 22px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ color: C.white, fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 28px", textAlign: "center" }}>
            {T.mapTitle}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 24, alignItems: "stretch" }} className="mx-split">
            <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, padding: "30px 28px", display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="pin" size={22} color={C.white} /></span>
                <div>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 3 }}>Мекенжай</div>
                  <div style={{ fontSize: 15, lineHeight: 1.5 }}>{T.addr}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="phone" size={22} color={C.white} /></span>
                <div>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 3 }}>Телефон</div>
                  <a href={`tel:${T.phone.replace(/[^+\d]/g, "")}`} style={{ fontSize: 17, fontWeight: 700, color: C.white, textDecoration: "none" }}>{T.phone}</a>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="clock" size={22} color={C.white} /></span>
                <div>
                  <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 3 }}>Жұмыс уақыты</div>
                  <div style={{ fontSize: 15 }}>{T.workHours}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: "auto", flexWrap: "wrap" }}>
                <a href="https://2gis.kz/shymkent/search/Сулейменов 17" target="_blank" rel="noreferrer"
                   style={{ flex: "1 1 120px", textAlign: "center", background: C.white, color: C.maroon, fontWeight: 700, fontSize: 14, padding: "12px 14px", borderRadius: 10, textDecoration: "none" }}>
                  2GIS →
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=Сулейменов+17+Шымкент" target="_blank" rel="noreferrer"
                   style={{ flex: "1 1 120px", textAlign: "center", background: "transparent", color: C.white, border: "1px solid rgba(255,255,255,0.35)", fontWeight: 600, fontSize: 14, padding: "12px 14px", borderRadius: 10, textDecoration: "none" }}>
                  {T.mapRoute}
                </a>
              </div>
            </div>
            <div style={{ borderRadius: 18, overflow: "hidden", minHeight: 320, border: "1px solid rgba(255,255,255,0.12)" }}>
              <iframe
                title="Maximum School — карта"
                src="https://maps.google.com/maps?q=Сулейменов%2017%20Шымкент&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", minHeight: 320, filter: "grayscale(0.15)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
