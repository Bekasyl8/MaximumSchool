import React, { useMemo, useState } from "react";
import { pb, waDigits } from "../lib/pb.js";
import { C } from "../lib/theme.js";
import { useCollection, errText } from "./useCollection.js";
import {
  Button, Card, ConfirmDialog, Empty, Notice, PageHead, Select, Spinner,
} from "./ui.jsx";

const STATUS = {
  new: { label: "Жаңа", color: C.maroon, bg: "rgba(168,36,42,0.10)" },
  contacted: { label: "Хабарласылды", color: C.warn, bg: "rgba(180,105,14,0.12)" },
  enrolled: { label: "Тіркелді", color: C.ok, bg: "rgba(46,125,79,0.12)" },
  rejected: { label: "Қабылданбады", color: C.mute, bg: "rgba(110,97,87,0.10)" },
};

const fmtWhen = (v) => {
  if (!v) return "—";
  const d = new Date(v);
  return Number.isNaN(+d)
    ? "—"
    : d.toLocaleString("kk-KZ", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

export default function Leads() {
  const { items, loading, error, setError, reload } = useCollection("leads", "-created");
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const shown = useMemo(
    () => (filter === "all" ? items : items.filter((l) => (l.status || "new") === filter)),
    [items, filter]
  );

  const newCount = items.filter((l) => (l.status || "new") === "new").length;

  const changeStatus = async (lead, status) => {
    setBusyId(lead.id);
    try {
      await pb.collection("leads").update(lead.id, { status });
      await reload();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusyId(null);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await pb.collection("leads").delete(toDelete.id);
      setToDelete(null);
      await reload();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead
        title="Өтінімдер"
        count={items.length}
        action={
          <Select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ width: 190 }}>
            <option value="all">Барлығы</option>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </Select>
        }
      />

      {newCount > 0 && (
        <Notice kind="info">
          Өңделмеген {newCount} жаңа өтінім бар.
        </Notice>
      )}

      {error && <Notice kind="error" onClose={() => setError("")}>{error}</Notice>}

      {loading ? (
        <Spinner />
      ) : shown.length === 0 ? (
        <Empty>
          {items.length === 0
            ? "Әзірге өтінім жоқ. Сайттағы форма арқылы келген өтінімдер осында түседі."
            : "Бұл сүзгі бойынша өтінім табылмады."}
        </Empty>
      ) : (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {shown.map((l, i) => {
            const st = STATUS[l.status || "new"] ?? STATUS.new;
            return (
              <div
                key={l.id}
                className="ad-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 18px",
                  borderTop: i === 0 ? "none" : `1px solid ${C.line}`,
                  flexWrap: "wrap",
                  opacity: busyId === l.id ? 0.55 : 1,
                }}
              >
                <div style={{ flex: "1 1 190px", minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15.5 }}>{l.name}</div>
                  <div style={{ fontSize: 13, color: C.mute, marginTop: 2 }}>
                    {l.klass ? `${l.klass} сынып · ` : ""}
                    {fmtWhen(l.created)}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8, flex: "0 0 auto" }}>
                  <a
                    href={`tel:${waDigits(l.phone)}`}
                    className="ad-link"
                    style={{ fontWeight: 700, fontSize: 15, color: C.ink, textDecoration: "none" }}
                  >
                    {l.phone}
                  </a>
                  <a
                    href={`https://wa.me/${waDigits(l.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ad-link ad-btn"
                    style={{
                      background: "rgba(46,125,79,0.12)", color: C.ok, border: "1px solid rgba(46,125,79,0.3)",
                      borderRadius: 9, padding: "7px 12px", fontSize: 13, fontWeight: 700, textDecoration: "none",
                    }}
                  >
                    WhatsApp
                  </a>
                </div>

                <span
                  style={{
                    flex: "0 0 auto", fontSize: 12, fontWeight: 700, color: st.color, background: st.bg,
                    border: `1px solid ${st.color}33`, borderRadius: 999, padding: "5px 11px",
                  }}
                >
                  {st.label}
                </span>

                <Select
                  aria-label="Күйін өзгерту"
                  value={l.status || "new"}
                  disabled={busyId === l.id}
                  onChange={(e) => changeStatus(l, e.target.value)}
                  style={{ width: 168, flex: "0 0 auto", padding: "8px 10px", fontSize: 13.5 }}
                >
                  {Object.entries(STATUS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </Select>

                <Button
                  variant="danger"
                  onClick={() => setToDelete(l)}
                  style={{ padding: "8px 13px", fontSize: 13, flex: "0 0 auto" }}
                >
                  Өшіру
                </Button>
              </div>
            );
          })}
        </Card>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Өтінімді өшіру"
        text={`«${toDelete?.name}» (${toDelete?.phone}) өтінімі толық өшіріледі.`}
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
        busy={busy}
      />
    </>
  );
}
