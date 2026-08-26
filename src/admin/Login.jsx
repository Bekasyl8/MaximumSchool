import React, { useState } from "react";
import { pb } from "../lib/pb.js";
import { C, FONT } from "../lib/theme.js";
import { Button, Field, Input, Notice, Card } from "./ui.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      await pb.collection("users").authWithPassword(email.trim(), pass);
      // authStore обновится сам, AdminApp перерисуется.
    } catch {
      // Не уточняем, что именно неверно — почта или пароль.
      setErr("Кіру мүмкін болмады. Электрондық пошта немесе құпиясөз қате.");
      setBusy(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: FONT,
        background: `linear-gradient(160deg, ${C.maroonDeep} 0%, ${C.maroonInk} 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 22,
      }}
    >
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <img
            src="/assets/maximum-icon.png"
            alt=""
            aria-hidden="true"
            width={54}
            height={54}
            style={{ borderRadius: 12, objectFit: "cover" }}
          />
          <h1 style={{ color: C.white, fontSize: 22, fontWeight: 800, margin: "12px 0 4px" }}>
            Maximum School
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14.5, margin: 0 }}>
            Басқару панелі
          </p>
        </div>

        <Card>
          <form onSubmit={submit} noValidate>
            {err && <Notice kind="error">{err}</Notice>}
            <Field label="Электрондық пошта">
              <Input
                type="email"
                name="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="director@maximumschool.kz"
              />
            </Field>
            <Field label="Құпиясөз">
              <Input
                type="password"
                name="password"
                autoComplete="current-password"
                required
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
            </Field>
            <Button type="submit" disabled={busy || !email || !pass} style={{ width: "100%" }}>
              {busy ? "Кіру…" : "Кіру"}
            </Button>
          </form>
        </Card>

        <p style={{ textAlign: "center", marginTop: 18, fontSize: 13.5 }}>
          <a href="/" className="ad-link" style={{ color: "rgba(255,255,255,0.75)" }}>
            ← Сайтқа қайту
          </a>
        </p>
      </div>
    </div>
  );
}
