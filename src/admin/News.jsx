import React, { useState } from "react";
import { pb, fileUrl } from "../lib/pb.js";
import { C } from "../lib/theme.js";
import { slugify, textToHtml, htmlToText } from "../lib/slug.js";
import { useCollection, errText } from "./useCollection.js";
import {
  Button, Card, ConfirmDialog, Empty, Field, ImagePicker,
  Input, Notice, PageHead, Spinner, Switch, Textarea,
} from "./ui.jsx";

const today = () => new Date().toISOString().slice(0, 10);
const blank = { title: "", slug: "", excerpt: "", bodyText: "", published_at: today(), published: true };

const fmtDate = (v) => {
  if (!v) return "—";
  const d = new Date(v);
  return Number.isNaN(+d) ? "—" : d.toLocaleDateString("kk-KZ", { day: "2-digit", month: "long", year: "numeric" });
};

export default function News() {
  const { items, loading, error, setError, reload } = useCollection("news", "-published_at");
  const [form, setForm] = useState(null);
  const [cover, setCover] = useState(null);
  const [clearCover, setClearCover] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState("");
  const [toDelete, setToDelete] = useState(null);

  const openNew = () => {
    setForm({ ...blank });
    setCover(null);
    setClearCover(false);
    setSlugTouched(false);
    setError("");
  };

  const openEdit = (rec) => {
    setForm({
      ...rec,
      bodyText: htmlToText(rec.body),
      published_at: (rec.published_at || "").slice(0, 10) || today(),
    });
    setCover(null);
    setClearCover(false);
    setSlugTouched(true); // у существующей записи адрес не перезаписываем автоматически
    setError("");
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onTitle = (v) => {
    setForm((f) => ({ ...f, title: v, slug: slugTouched ? f.slug : slugify(v) }));
  };

  const save = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Тақырыпты жазыңыз.");
    const slug = slugify(form.slug || form.title);
    if (!slug) return setError("Адрес (slug) бос болмауы керек.");

    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("title", form.title.trim());
      fd.append("slug", slug);
      fd.append("excerpt", (form.excerpt ?? "").trim());
      fd.append("body", textToHtml(form.bodyText ?? ""));
      fd.append("published_at", `${form.published_at} 00:00:00`);
      fd.append("published", form.published ? "true" : "false");
      if (cover) fd.append("cover", cover);
      else if (clearCover) fd.append("cover", "");

      if (form.id) await pb.collection("news").update(form.id, fd);
      else await pb.collection("news").create(fd);

      setOk(form.id ? "Жаңалық жаңартылды." : "Жаңалық қосылды.");
      setForm(null);
      await reload();
    } catch (err) {
      const t = errText(err);
      setError(/slug/i.test(t) ? "Бұл адрес (slug) бос емес — басқасын таңдаңыз." : t);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await pb.collection("news").delete(toDelete.id);
      setToDelete(null);
      setOk("Жаңалық өшірілді.");
      await reload();
    } catch (err) {
      setError(errText(err));
    } finally {
      setBusy(false);
    }
  };

  const currentPreview = cover
    ? URL.createObjectURL(cover)
    : !clearCover && form?.cover
    ? fileUrl(form, form.cover, "200x0")
    : null;

  return (
    <>
      <PageHead
        title="Жаңалықтар"
        count={items.length}
        action={<Button onClick={openNew}>+ Жаңалық қосу</Button>}
      />

      {error && <Notice kind="error" onClose={() => setError("")}>{error}</Notice>}
      {ok && <Notice kind="ok" onClose={() => setOk("")}>{ok}</Notice>}

      {form && (
        <Card style={{ marginBottom: 24 }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 18, fontWeight: 800 }}>
            {form.id ? "Жаңалықты өңдеу" : "Жаңа жаңалық"}
          </h2>
          <form onSubmit={save} noValidate>
            <Field label="Тақырып">
              <Input value={form.title} onChange={(e) => onTitle(e.target.value)} required />
            </Field>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }} className="ad-grid2">
              <Field label="Сілтеме адресі" hint="(латын әріптері мен сызықша)">
                <Input
                  value={form.slug}
                  onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }}
                  placeholder="qabyldau-bastaldy"
                />
              </Field>
              <Field label="Жариялау күні">
                <Input
                  type="date"
                  value={form.published_at}
                  onChange={(e) => set("published_at", e.target.value)}
                />
              </Field>
            </div>

            <Field label="Қысқаша мазмұны" hint="(тізімде көрінеді)">
              <Textarea
                rows={2}
                value={form.excerpt ?? ""}
                onChange={(e) => set("excerpt", e.target.value)}
                maxLength={400}
              />
            </Field>

            <Field label="Толық мәтіні" hint="(абзацтарды бос жолмен ажыратыңыз)">
              <Textarea
                rows={9}
                value={form.bodyText ?? ""}
                onChange={(e) => set("bodyText", e.target.value)}
              />
            </Field>

            <ImagePicker
              label="Мұқаба суреті"
              previewUrl={currentPreview}
              onPick={(f) => { setCover(f); setClearCover(false); }}
              onClear={() => { setCover(null); setClearCover(true); }}
            />

            <div style={{ marginBottom: 20 }}>
              <Switch
                checked={form.published}
                onChange={(v) => set("published", v)}
                label="Жариялау (сөндірілсе — қаралама)"
              />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <Button type="submit" disabled={busy}>{busy ? "Сақталуда…" : "Сақтау"}</Button>
              <Button type="button" variant="ghost" onClick={() => setForm(null)} disabled={busy}>
                Болдырмау
              </Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <Spinner />
      ) : items.length === 0 ? (
        <Empty>Әзірге жаңалық жоқ.</Empty>
      ) : (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {items.map((n, i) => (
            <div
              key={n.id}
              className="ad-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "13px 18px",
                borderTop: i === 0 ? "none" : `1px solid ${C.line}`,
              }}
            >
              <div
                style={{
                  width: 64, height: 46, borderRadius: 8, flexShrink: 0, overflow: "hidden",
                  background: C.cream, border: `1px solid ${C.line}`,
                }}
              >
                {n.cover && (
                  <img
                    src={fileUrl(n, n.cover, "160x120")}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{n.title}</div>
                <div style={{ fontSize: 12.5, color: C.mute, marginTop: 2 }}>
                  {fmtDate(n.published_at)} · /{n.slug}
                </div>
              </div>

              {!n.published && (
                <span
                  style={{
                    fontSize: 11.5, fontWeight: 700, color: C.warn, background: "rgba(180,105,14,0.12)",
                    border: "1px solid rgba(180,105,14,0.3)", borderRadius: 999, padding: "4px 10px",
                  }}
                >
                  қаралама
                </span>
              )}

              <Button variant="ghost" onClick={() => openEdit(n)} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                Өңдеу
              </Button>
              <Button variant="danger" onClick={() => setToDelete(n)} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                Өшіру
              </Button>
            </div>
          ))}
        </Card>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Жаңалықты өшіру"
        text={`«${toDelete?.title}» жаңалығы толық өшіріледі.`}
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
        busy={busy}
      />

      <style>{`@media (max-width: 700px) { .ad-grid2 { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
