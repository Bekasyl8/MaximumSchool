import React, { useState } from "react";
import { pb, fileUrl } from "../lib/pb.js";
import { C } from "../lib/theme.js";
import { useCollection, errText } from "./useCollection.js";
import {
  Button, Card, ConfirmDialog, Empty, Field, ImagePicker,
  Input, Notice, PageHead, Spinner, Switch, Textarea,
} from "./ui.jsx";

const blank = {
  name: "", role: "", tag: "",
  quote: "", education: "", experience: "", achievement: "", achievement_value: "",
  sort_order: 0, published: true,
};

export default function Teachers() {
  const { items, loading, error, setError, reload } = useCollection("teachers", "sort_order");
  const [form, setForm] = useState(null);   // null = форма закрыта
  const [photo, setPhoto] = useState(null); // выбранный File
  const [clearPhoto, setClearPhoto] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState("");
  const [toDelete, setToDelete] = useState(null);

  const openNew = () => {
    setForm({ ...blank, sort_order: items.length + 1 });
    setPhoto(null);
    setClearPhoto(false);
    setError("");
  };

  const openEdit = (rec) => {
    setForm({ ...rec });
    setPhoto(null);
    setClearPhoto(false);
    setError("");
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim()) {
      setError("Аты-жөні мен пәні толтырылуы керек.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("name", form.name.trim());
      fd.append("role", form.role.trim());
      fd.append("tag", (form.tag ?? "").trim());
      // Подробная карточка: списки хранятся построчно.
      fd.append("quote", (form.quote ?? "").trim());
      fd.append("education", (form.education ?? "").trim());
      fd.append("experience", (form.experience ?? "").trim());
      fd.append("achievement", (form.achievement ?? "").trim());
      fd.append("achievement_value", (form.achievement_value ?? "").trim());
      fd.append("sort_order", String(Number(form.sort_order) || 0));
      fd.append("published", form.published ? "true" : "false");
      if (photo) fd.append("photo", photo);
      else if (clearPhoto) fd.append("photo", "");

      if (form.id) await pb.collection("teachers").update(form.id, fd);
      else await pb.collection("teachers").create(fd);

      setOk(form.id ? "Ұстаз жаңартылды." : "Ұстаз қосылды.");
      setForm(null);
      await reload();
    } catch (err) {
      setError(errText(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await pb.collection("teachers").delete(toDelete.id);
      setToDelete(null);
      setOk("Ұстаз өшірілді.");
      await reload();
    } catch (err) {
      setError(errText(err));
    } finally {
      setBusy(false);
    }
  };

  const currentPreview = photo
    ? URL.createObjectURL(photo)
    : !clearPhoto && form?.photo
    ? fileUrl(form, form.photo, "160x160")
    : null;

  return (
    <>
      <PageHead
        title="Ұстаздар"
        count={items.length}
        action={<Button onClick={openNew}>+ Ұстаз қосу</Button>}
      />

      {error && <Notice kind="error" onClose={() => setError("")}>{error}</Notice>}
      {ok && <Notice kind="ok" onClose={() => setOk("")}>{ok}</Notice>}

      {form && (
        <Card style={{ marginBottom: 24 }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 18, fontWeight: 800 }}>
            {form.id ? "Ұстазды өңдеу" : "Жаңа ұстаз"}
          </h2>
          <form onSubmit={save} noValidate>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="ad-grid2">
              <Field label="Аты-жөні">
                <Input value={form.name} onChange={(e) => set("name", e.target.value)} required />
              </Field>
              <Field label="Пәні / қызметі">
                <Input
                  value={form.role}
                  onChange={(e) => set("role", e.target.value)}
                  placeholder="Математика мұғалімі"
                  required
                />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="ad-grid2">
              <Field label="Белгі" hint="(міндетті емес)">
                <Input value={form.tag ?? ""} onChange={(e) => set("tag", e.target.value)} placeholder="IELTS 8.5" />
              </Field>
              <Field label="Тәртібі" hint="(кіші сан — жоғары тұрады)">
                <Input
                  type="number"
                  value={form.sort_order ?? 0}
                  onChange={(e) => set("sort_order", e.target.value)}
                />
              </Field>
            </div>

            <ImagePicker
              label="Фото"
              previewUrl={currentPreview}
              onPick={(f) => { setPhoto(f); setClearPhoto(false); }}
              onClear={() => { setPhoto(null); setClearPhoto(true); }}
            />

            {/* ── подробная карточка (открывается по клику на сайте) ── */}
            <div style={{
              margin: "6px 0 20px", padding: "18px 18px 4px",
              background: C.cream, border: `1px solid ${C.line}`, borderRadius: 12,
            }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 15.5, fontWeight: 800 }}>
                Толық ақпарат
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: 13.5, color: C.mute, lineHeight: 1.5 }}>
                Оқушы ұстаздың суретін басқанда осы мәліметтер ашылады.
                Тізімдерде әр жаңа жол — бөлек жазба. Бос қалдырсаңыз, ол блок көрінбейді.
              </p>

              <Field label="Дәйексөз" hint="(міндетті емес)">
                <Textarea
                  rows={3}
                  value={form.quote ?? ""}
                  onChange={(e) => set("quote", e.target.value)}
                  placeholder="Білімге ұмтылу, жетістікке жеткізеді."
                />
              </Field>

              <Field label="Білімі" hint="әр жол — бөлек жазба">
                <Textarea
                  rows={3}
                  value={form.education ?? ""}
                  onChange={(e) => set("education", e.target.value)}
                  placeholder={"2018–2022 — М. Әуезов атындағы университет\nТарих мамандығы"}
                />
              </Field>

              <Field label="Тәжірибесі" hint="әр жол — бөлек жазба">
                <Textarea
                  rows={3}
                  value={form.experience ?? ""}
                  onChange={(e) => set("experience", e.target.value)}
                  placeholder={"Maximum School — 2022 жылдан бері"}
                />
              </Field>

              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }} className="ad-grid2">
                <Field label="Үздік нәтижесі" hint="(міндетті емес)">
                  <Textarea
                    rows={2}
                    value={form.achievement ?? ""}
                    onChange={(e) => set("achievement", e.target.value)}
                    placeholder="2022 жылдан бері оқушыларының Қазақстан тарихынан үздік нәтижесі"
                  />
                </Field>
                <Field label="Нәтиже саны" hint="ірі жазылады">
                  <Input
                    value={form.achievement_value ?? ""}
                    onChange={(e) => set("achievement_value", e.target.value)}
                    placeholder="20/20"
                  />
                </Field>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <Switch
                checked={form.published}
                onChange={(v) => set("published", v)}
                label="Сайтта көрсету"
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
        <Empty>Әзірге ұстаз қосылмаған. «Ұстаз қосу» батырмасын басыңыз.</Empty>
      ) : (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {items.map((t, i) => (
            <div
              key={t.id}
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
                  width: 46, height: 46, borderRadius: 10, flexShrink: 0, overflow: "hidden",
                  background: C.cream, border: `1px solid ${C.line}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {t.photo ? (
                  <img
                    src={fileUrl(t, t.photo, "100x100")}
                    alt=""
                    width={46}
                    height={46}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <span style={{ fontSize: 10, color: C.mute }}>жоқ</span>
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15.5 }}>{t.name}</div>
                <div style={{ fontSize: 13.5, color: C.mute }}>
                  {t.role}
                  {t.tag ? ` · ${t.tag}` : ""}
                </div>
              </div>

              {!t.published && (
                <span
                  style={{
                    fontSize: 11.5, fontWeight: 700, color: C.warn, background: "rgba(180,105,14,0.12)",
                    border: "1px solid rgba(180,105,14,0.3)", borderRadius: 999, padding: "4px 10px",
                  }}
                >
                  жасырын
                </span>
              )}

              <Button variant="ghost" onClick={() => openEdit(t)} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                Өңдеу
              </Button>
              <Button variant="danger" onClick={() => setToDelete(t)} style={{ padding: "8px 14px", fontSize: 13.5 }}>
                Өшіру
              </Button>
            </div>
          ))}
        </Card>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Ұстазды өшіру"
        text={`«${toDelete?.name}» жазбасы толық өшіріледі. Бұны қайтару мүмкін емес.`}
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
        busy={busy}
      />

      <style>{`@media (max-width: 700px) { .ad-grid2 { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
