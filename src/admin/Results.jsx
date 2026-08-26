import React, { useState } from "react";
import { pb, fileUrl } from "../lib/pb.js";
import { C } from "../lib/theme.js";
import { useCollection, errText } from "./useCollection.js";
import {
  Button, Card, ConfirmDialog, Empty, Field, ImagePicker,
  Input, Notice, PageHead, Spinner, Switch,
} from "./ui.jsx";

const blank = { student_name: "", score: "", subjects: "", year: "", sort_order: 0, published: true };

export default function Results() {
  const { items, loading, error, setError, reload } = useCollection("results", "sort_order");
  const [form, setForm] = useState(null);
  const [poster, setPoster] = useState(null);
  const [clearPoster, setClearPoster] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState("");
  const [toDelete, setToDelete] = useState(null);

  const openNew = () => {
    setForm({ ...blank, sort_order: items.length + 1 });
    setPoster(null);
    setClearPoster(false);
    setError("");
  };

  const openEdit = (rec) => {
    setForm({ ...rec, year: rec.year || "" });
    setPoster(null);
    setClearPoster(false);
    setError("");
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    const score = Number(form.score);
    if (!form.student_name.trim()) return setError("Оқушының аты-жөнін жазыңыз.");
    if (!Number.isFinite(score) || score < 0 || score > 140) {
      return setError("Балл 0 мен 140 аралығында болуы керек.");
    }
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("student_name", form.student_name.trim());
      fd.append("score", String(score));
      fd.append("subjects", (form.subjects ?? "").trim());
      if (form.year) fd.append("year", String(Number(form.year)));
      fd.append("sort_order", String(Number(form.sort_order) || 0));
      fd.append("published", form.published ? "true" : "false");
      if (poster) fd.append("poster", poster);
      else if (clearPoster) fd.append("poster", "");

      if (form.id) await pb.collection("results").update(form.id, fd);
      else await pb.collection("results").create(fd);

      setOk(form.id ? "Нәтиже жаңартылды." : "Нәтиже қосылды.");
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
      await pb.collection("results").delete(toDelete.id);
      setToDelete(null);
      setOk("Нәтиже өшірілді.");
      await reload();
    } catch (err) {
      setError(errText(err));
    } finally {
      setBusy(false);
    }
  };

  const currentPreview = poster
    ? URL.createObjectURL(poster)
    : !clearPoster && form?.poster
    ? fileUrl(form, form.poster, "200x0")
    : null;

  return (
    <>
      <PageHead
        title="ҰБТ нәтижелері"
        count={items.length}
        action={<Button onClick={openNew}>+ Нәтиже қосу</Button>}
      />

      <Notice kind="info">
        Постерде оқушының аты-жөні мен фотосы болады. Жариялау үшін оқушының (кәмелетке
        толмаған болса — ата-анасының) жазбаша рұқсаты болуы тиіс.
      </Notice>

      {error && <Notice kind="error" onClose={() => setError("")}>{error}</Notice>}
      {ok && <Notice kind="ok" onClose={() => setOk("")}>{ok}</Notice>}

      {form && (
        <Card style={{ marginBottom: 24 }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 18, fontWeight: 800 }}>
            {form.id ? "Нәтижені өңдеу" : "Жаңа нәтиже"}
          </h2>
          <form onSubmit={save} noValidate>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }} className="ad-grid2">
              <Field label="Оқушының аты-жөні">
                <Input
                  value={form.student_name}
                  onChange={(e) => set("student_name", e.target.value)}
                  required
                />
              </Field>
              <Field label="Балл" hint="(0–140)">
                <Input
                  type="number"
                  min={0}
                  max={140}
                  value={form.score}
                  onChange={(e) => set("score", e.target.value)}
                  required
                />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 18 }} className="ad-grid3">
              <Field label="Пәндер">
                <Input
                  value={form.subjects ?? ""}
                  onChange={(e) => set("subjects", e.target.value)}
                  placeholder="Биология - Химия"
                />
              </Field>
              <Field label="Жылы" hint="(міндетті емес)">
                <Input
                  type="number"
                  min={2000}
                  max={2100}
                  value={form.year ?? ""}
                  onChange={(e) => set("year", e.target.value)}
                  placeholder="2026"
                />
              </Field>
              <Field label="Тәртібі">
                <Input
                  type="number"
                  value={form.sort_order ?? 0}
                  onChange={(e) => set("sort_order", e.target.value)}
                />
              </Field>
            </div>

            <ImagePicker
              label="Постер"
              previewUrl={currentPreview}
              onPick={(f) => { setPoster(f); setClearPoster(false); }}
              onClear={() => { setPoster(null); setClearPoster(true); }}
            />

            <div style={{ marginBottom: 20 }}>
              <Switch checked={form.published} onChange={(v) => set("published", v)} label="Сайтта көрсету" />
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
        <Empty>Әзірге нәтиже қосылмаған.</Empty>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
            gap: 16,
          }}
        >
          {items.map((r) => (
            <Card key={r.id} style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ aspectRatio: "4 / 5", background: C.cream, position: "relative" }}>
                {r.poster ? (
                  <img
                    src={fileUrl(r, r.poster, "400x0")}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  <div
                    style={{
                      position: "absolute", inset: 0, display: "flex", alignItems: "center",
                      justifyContent: "center", color: C.mute, fontSize: 13,
                    }}
                  >
                    постер жоқ
                  </div>
                )}
                <span
                  style={{
                    position: "absolute", top: 10, left: 10, background: C.maroon, color: C.white,
                    borderRadius: 999, padding: "4px 11px", fontSize: 13, fontWeight: 800,
                  }}
                >
                  {r.score}
                </span>
                {!r.published && (
                  <span
                    style={{
                      position: "absolute", top: 10, right: 10, background: "rgba(27,20,16,0.82)",
                      color: C.white, borderRadius: 999, padding: "4px 10px", fontSize: 11, fontWeight: 700,
                    }}
                  >
                    жасырын
                  </span>
                )}
              </div>
              <div style={{ padding: "12px 14px", flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14.5, lineHeight: 1.3 }}>{r.student_name}</div>
                <div style={{ fontSize: 12.5, color: C.mute, marginTop: 3 }}>
                  {r.subjects || "—"}
                  {r.year ? ` · ${r.year}` : ""}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, padding: "0 14px 14px" }}>
                <Button
                  variant="ghost"
                  onClick={() => openEdit(r)}
                  style={{ flex: 1, padding: "8px 10px", fontSize: 13 }}
                >
                  Өңдеу
                </Button>
                <Button
                  variant="danger"
                  onClick={() => setToDelete(r)}
                  style={{ padding: "8px 12px", fontSize: 13 }}
                >
                  Өшіру
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Нәтижені өшіру"
        text={`«${toDelete?.student_name}» (${toDelete?.score} балл) жазбасы мен постері толық өшіріледі.`}
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
        busy={busy}
      />

      <style>{`
        @media (max-width: 760px) {
          .ad-grid2, .ad-grid3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
