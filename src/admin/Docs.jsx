import React, { useMemo, useState } from "react";
import { pb, fileUrl } from "../lib/pb.js";
import { C } from "../lib/theme.js";
import { slugify } from "../lib/slug.js";
import { useCollection, errText } from "./useCollection.js";
import {
  Button, Card, ConfirmDialog, Empty, Field,
  Input, Notice, PageHead, Spinner, Switch,
} from "./ui.jsx";

const blankSection = { title: "", slug: "", description: "", sort_order: 0, published: true };
const blankDoc = { title: "", note: "", sort_order: 0, published: true };

const humanSize = (bytes) => {
  if (!bytes) return "";
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} МБ` : `${Math.round(bytes / 1024)} КБ`;
};

export default function Docs() {
  const sections = useCollection("doc_sections", "sort_order");
  const docs = useCollection("documents", "sort_order");

  const [secForm, setSecForm] = useState(null);
  const [docForm, setDocForm] = useState(null); // { ...doc, section: id }
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState("");
  const [err, setErr] = useState("");
  const [delSection, setDelSection] = useState(null);
  const [delDoc, setDelDoc] = useState(null);
  const [openId, setOpenId] = useState(null); // какой раздел раскрыт

  const fileInput = React.useRef(null);

  // Документы, сгруппированные по разделу.
  const bySection = useMemo(() => {
    const map = new Map();
    for (const d of docs.items) {
      if (!map.has(d.section)) map.set(d.section, []);
      map.get(d.section).push(d);
    }
    return map;
  }, [docs.items]);

  const loading = sections.loading || docs.loading;
  const error = err || sections.error || docs.error;
  const clearError = () => { setErr(""); sections.setError(""); docs.setError(""); };

  const reloadAll = async () => { await Promise.all([sections.reload(), docs.reload()]); };

  // ── разделы ───────────────────────────────────────────────────────────────
  const saveSection = async (e) => {
    e.preventDefault();
    const title = secForm.title.trim();
    if (!title) return setErr("Бөлім атауын жазыңыз.");
    const slug = (secForm.slug || slugify(title)).trim();
    if (!/^[a-z0-9-]+$/.test(slug)) return setErr("Мекенжай тек латын әрпі, сан және сызықша болуы керек.");

    setBusy(true);
    clearError();
    try {
      const data = {
        title,
        slug,
        description: (secForm.description ?? "").trim(),
        sort_order: Number(secForm.sort_order) || 0,
        published: !!secForm.published,
      };
      if (secForm.id) await pb.collection("doc_sections").update(secForm.id, data);
      else await pb.collection("doc_sections").create(data);
      setOk(secForm.id ? "Бөлім жаңартылды." : "Бөлім қосылды.");
      setSecForm(null);
      await reloadAll();
    } catch (e2) {
      setErr(errText(e2));
    } finally {
      setBusy(false);
    }
  };

  const removeSection = async () => {
    setBusy(true);
    try {
      // В базе стоит cascadeDelete: документы раздела удалятся вместе с ним.
      await pb.collection("doc_sections").delete(delSection.id);
      setDelSection(null);
      setOk("Бөлім өшірілді.");
      await reloadAll();
    } catch (e) {
      setErr(errText(e));
    } finally {
      setBusy(false);
    }
  };

  // ── документы ─────────────────────────────────────────────────────────────
  const saveDoc = async (e) => {
    e.preventDefault();
    const title = docForm.title.trim();
    if (!title) return setErr("Құжат атауын жазыңыз.");
    if (!docForm.id && !file) return setErr("Файл таңдаңыз (PDF немесе скан).");

    setBusy(true);
    clearError();
    try {
      const fd = new FormData();
      fd.append("title", title);
      fd.append("section", docForm.section);
      fd.append("note", (docForm.note ?? "").trim());
      fd.append("sort_order", String(Number(docForm.sort_order) || 0));
      fd.append("published", docForm.published ? "true" : "false");
      if (file) fd.append("file", file);

      if (docForm.id) await pb.collection("documents").update(docForm.id, fd);
      else await pb.collection("documents").create(fd);

      setOk(docForm.id ? "Құжат жаңартылды." : "Құжат қосылды.");
      setDocForm(null);
      setFile(null);
      await docs.reload();
    } catch (e2) {
      setErr(errText(e2));
    } finally {
      setBusy(false);
    }
  };

  const removeDoc = async () => {
    setBusy(true);
    try {
      await pb.collection("documents").delete(delDoc.id);
      setDelDoc(null);
      setOk("Құжат өшірілді.");
      await docs.reload();
    } catch (e) {
      setErr(errText(e));
    } finally {
      setBusy(false);
    }
  };

  const openNewDoc = (sectionId, count) => {
    setDocForm({ ...blankDoc, section: sectionId, sort_order: count + 1 });
    setFile(null);
    clearError();
  };

  return (
    <>
      <PageHead
        title="Мектеп туралы"
        count={sections.items.length}
        action={
          <Button onClick={() => { setSecForm({ ...blankSection, sort_order: sections.items.length + 1 }); clearError(); }}>
            + Бөлім қосу
          </Button>
        }
      />

      <p style={{ color: C.mute, fontSize: 14, margin: "-8px 0 20px", lineHeight: 1.55 }}>
        Мұнда мектеп құжаттары сақталады. Алдымен бөлім жасаңыз (мысалы «Лицензия»),
        сосын оның ішіне PDF файлдарды жүктеңіз. Сайтта олар «Мектеп туралы» мәзірінде көрінеді.
      </p>

      {error && <Notice kind="error" onClose={clearError}>{error}</Notice>}
      {ok && <Notice kind="ok" onClose={() => setOk("")}>{ok}</Notice>}

      {/* форма раздела */}
      {secForm && (
        <Card style={{ marginBottom: 24 }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 18, fontWeight: 800 }}>
            {secForm.id ? "Бөлімді өңдеу" : "Жаңа бөлім"}
          </h2>
          <form onSubmit={saveSection} noValidate>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="ad-grid2">
              <Field label="Бөлім атауы">
                <Input
                  value={secForm.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    // Пока адрес не трогали руками — держим его в паре с названием.
                    setSecForm((f) => ({
                      ...f,
                      title,
                      slug: f.id || f.slugTouched ? f.slug : slugify(title),
                    }));
                  }}
                  placeholder="Лицензия"
                  required
                />
              </Field>
              <Field label="Мекенжай (сілтеме)" hint="латынмен">
                <Input
                  value={secForm.slug}
                  onChange={(e) => setSecForm((f) => ({ ...f, slug: e.target.value, slugTouched: true }))}
                  placeholder="litsenziya"
                />
              </Field>
            </div>
            <Field label="Сипаттама" hint="(міндетті емес)">
              <Input
                value={secForm.description ?? ""}
                onChange={(e) => setSecForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Білім беру қызметіне арналған лицензия"
              />
            </Field>
            <Field label="Тәртібі" hint="(кіші сан — жоғары тұрады)">
              <Input
                type="number"
                value={secForm.sort_order ?? 0}
                onChange={(e) => setSecForm((f) => ({ ...f, sort_order: e.target.value }))}
              />
            </Field>
            <div style={{ marginBottom: 20 }}>
              <Switch
                checked={secForm.published}
                onChange={(v) => setSecForm((f) => ({ ...f, published: v }))}
                label="Сайтта көрсету"
              />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Button type="submit" disabled={busy}>{busy ? "Сақталуда…" : "Сақтау"}</Button>
              <Button type="button" variant="ghost" onClick={() => setSecForm(null)} disabled={busy}>
                Болдырмау
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* форма документа */}
      {docForm && (
        <Card style={{ marginBottom: 24 }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 18, fontWeight: 800 }}>
            {docForm.id ? "Құжатты өңдеу" : "Жаңа құжат"}
          </h2>
          <form onSubmit={saveDoc} noValidate>
            <Field label="Құжат атауы">
              <Input
                value={docForm.title}
                onChange={(e) => setDocForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Білім беру лицензиясы"
                required
              />
            </Field>

            <Field label="Файл" hint="PDF немесе скан (JPG/PNG), 25 МБ дейін">
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <input
                  ref={fileInput}
                  type="file"
                  accept="application/pdf,image/jpeg,image/png"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  style={{ display: "none" }}
                />
                <Button type="button" variant="ghost" onClick={() => fileInput.current?.click()}>
                  Файл таңдау
                </Button>
                <span style={{ fontSize: 14, color: C.mute }}>
                  {file
                    ? `${file.name} · ${humanSize(file.size)}`
                    : docForm.file
                    ? `Қазіргі файл: ${docForm.file}`
                    : "файл таңдалмаған"}
                </span>
              </div>
            </Field>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="ad-grid2">
              <Field label="Түсініктеме" hint="(міндетті емес)">
                <Input
                  value={docForm.note ?? ""}
                  onChange={(e) => setDocForm((f) => ({ ...f, note: e.target.value }))}
                  placeholder="2025 жылға дейін жарамды"
                />
              </Field>
              <Field label="Тәртібі">
                <Input
                  type="number"
                  value={docForm.sort_order ?? 0}
                  onChange={(e) => setDocForm((f) => ({ ...f, sort_order: e.target.value }))}
                />
              </Field>
            </div>

            <div style={{ marginBottom: 20 }}>
              <Switch
                checked={docForm.published}
                onChange={(v) => setDocForm((f) => ({ ...f, published: v }))}
                label="Сайтта көрсету"
              />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Button type="submit" disabled={busy}>{busy ? "Жүктелуде…" : "Сақтау"}</Button>
              <Button type="button" variant="ghost" onClick={() => { setDocForm(null); setFile(null); }} disabled={busy}>
                Болдырмау
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* список разделов с документами */}
      {loading ? (
        <Spinner />
      ) : sections.items.length === 0 ? (
        <Empty>Әзірге бөлім жоқ. «Бөлім қосу» батырмасын басыңыз.</Empty>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {sections.items.map((s) => {
            const list = bySection.get(s.id) ?? [];
            const isOpen = openId === s.id;
            return (
              <Card key={s.id} style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : s.id)}
                    aria-expanded={isOpen}
                    style={{
                      background: "none", border: "none", cursor: "pointer", padding: 0,
                      display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0, textAlign: "left",
                      fontFamily: "inherit",
                    }}
                  >
                    <span style={{ color: C.mute, fontSize: 13, transform: isOpen ? "rotate(90deg)" : "none", transition: "transform .2s" }}>▶</span>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: "block", fontWeight: 700, fontSize: 15.5 }}>{s.title}</span>
                      <span style={{ display: "block", fontSize: 13, color: C.mute }}>
                        /{s.slug} · {list.length} құжат
                      </span>
                    </span>
                  </button>

                  {!s.published && (
                    <span style={{
                      fontSize: 11.5, fontWeight: 700, color: C.warn, background: "rgba(180,105,14,0.12)",
                      border: "1px solid rgba(180,105,14,0.3)", borderRadius: 999, padding: "4px 10px",
                    }}>
                      жасырын
                    </span>
                  )}

                  <Button onClick={() => openNewDoc(s.id, list.length)} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                    + Құжат
                  </Button>
                  <Button variant="ghost" onClick={() => { setSecForm({ ...s }); clearError(); }} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                    Өңдеу
                  </Button>
                  <Button variant="danger" onClick={() => setDelSection(s)} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                    Өшіру
                  </Button>
                </div>

                {isOpen && (
                  <div style={{ borderTop: `1px solid ${C.line}`, background: C.cream }}>
                    {list.length === 0 ? (
                      <div style={{ padding: "16px 18px", fontSize: 14, color: C.mute }}>
                        Бұл бөлімде әзірге құжат жоқ.
                      </div>
                    ) : (
                      list.map((d, i) => (
                        <div
                          key={d.id}
                          style={{
                            display: "flex", alignItems: "center", gap: 12, padding: "12px 18px 12px 40px",
                            borderTop: i === 0 ? "none" : `1px solid ${C.line}`, flexWrap: "wrap",
                          }}
                        >
                          <span style={{ fontSize: 18 }} aria-hidden="true">📄</span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontWeight: 600, fontSize: 15 }}>{d.title}</div>
                            <div style={{ fontSize: 13, color: C.mute }}>
                              {d.file || "файл жоқ"}{d.note ? ` · ${d.note}` : ""}
                            </div>
                          </div>
                          {!d.published && (
                            <span style={{
                              fontSize: 11.5, fontWeight: 700, color: C.warn, background: "rgba(180,105,14,0.12)",
                              border: "1px solid rgba(180,105,14,0.3)", borderRadius: 999, padding: "4px 10px",
                            }}>
                              жасырын
                            </span>
                          )}
                          {d.file && (
                            <a
                              href={fileUrl(d, d.file)}
                              target="_blank"
                              rel="noreferrer"
                              style={{ fontSize: 13.5, fontWeight: 600, color: C.maroon, textDecoration: "none" }}
                            >
                              Ашу →
                            </a>
                          )}
                          <Button
                            variant="ghost"
                            onClick={() => { setDocForm({ ...d }); setFile(null); clearError(); }}
                            style={{ padding: "7px 12px", fontSize: 13 }}
                          >
                            Өңдеу
                          </Button>
                          <Button variant="danger" onClick={() => setDelDoc(d)} style={{ padding: "7px 12px", fontSize: 13 }}>
                            Өшіру
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={!!delSection}
        title="Бөлімді өшіру"
        text={
          `«${delSection?.title}» бөлімі және ондағы ` +
          `${(bySection.get(delSection?.id) ?? []).length} құжат толық өшіріледі. Бұны қайтару мүмкін емес.`
        }
        onConfirm={removeSection}
        onCancel={() => setDelSection(null)}
        busy={busy}
      />

      <ConfirmDialog
        open={!!delDoc}
        title="Құжатты өшіру"
        text={`«${delDoc?.title}» құжаты файлымен бірге өшіріледі. Бұны қайтару мүмкін емес.`}
        onConfirm={removeDoc}
        onCancel={() => setDelDoc(null)}
        busy={busy}
      />

      <style>{`@media (max-width: 700px) { .ad-grid2 { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
