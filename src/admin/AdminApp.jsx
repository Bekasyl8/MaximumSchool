import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { pb } from "../lib/pb.js";
import { C, FONT } from "../lib/theme.js";
import { AdminStyles, Button } from "./ui.jsx";
import Login from "./Login.jsx";

const SECTIONS = [
  { to: "/admin/ustazdar", label: "Ұстаздар" },
  { to: "/admin/natijeler", label: "ҰБТ нәтижелері" },
  { to: "/admin/janalyqtar", label: "Жаңалықтар" },
  { to: "/admin/mektep-turaly", label: "Мектеп туралы" },
  { to: "/admin/otinimder", label: "Өтінімдер" },
];

export default function AdminApp() {
  // authStore хранит токен в localStorage; подписываемся на изменения.
  const [authed, setAuthed] = useState(pb.authStore.isValid);
  const [user, setUser] = useState(pb.authStore.record);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    return pb.authStore.onChange(() => {
      setAuthed(pb.authStore.isValid);
      setUser(pb.authStore.record);
    });
  }, []);

  // Токен мог истечь, пока панель была закрыта — проверяем на сервере.
  useEffect(() => {
    if (!pb.authStore.isValid) return;
    pb.collection("users")
      .authRefresh()
      .catch(() => pb.authStore.clear());
  }, []);

  if (!authed) return <><AdminStyles /><Login /></>;

  const logout = () => {
    pb.authStore.clear();
    navigate("/admin");
  };

  return (
    <div style={{ fontFamily: FONT, color: C.ink, background: C.cream, minHeight: "100vh" }}>
      <AdminStyles />
      <style>{`
        .ad-shell { display: grid; grid-template-columns: 232px 1fr; min-height: 100vh; }
        .ad-side { background: ${C.maroonInk}; padding: 22px 16px; }
        .ad-nav { display: flex; flex-direction: column; gap: 4px; }
        .ad-navlink {
          display: block; padding: 11px 14px; border-radius: 10px; text-decoration: none;
          color: rgba(255,255,255,0.82); font-size: 14.5px; font-weight: 650;
          transition: background .15s, color .15s;
        }
        .ad-navlink:hover { background: rgba(255,255,255,0.08); color: #fff; }
        .ad-navlink.active { background: ${C.gold}; color: ${C.ink}; }
        .ad-main { padding: 30px 34px 60px; max-width: 1100px; }
        .ad-burger { display: none; }
        @media (max-width: 820px) {
          .ad-shell { grid-template-columns: 1fr; }
          .ad-side { padding: 14px 16px; }
          .ad-nav { display: none; }
          .ad-nav.open { display: flex; margin-top: 12px; }
          .ad-burger { display: inline-flex; }
          .ad-main { padding: 20px 18px 50px; }
        }
      `}</style>

      <div className="ad-shell">
        <aside className="ad-side">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <a
              href="/"
              className="ad-link"
              style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
            >
              <img
                src="/assets/maximum-icon.png"
                alt=""
                aria-hidden="true"
                width={34}
                height={34}
                style={{ borderRadius: 9, objectFit: "cover" }}
              />
              <span style={{ color: C.white, fontWeight: 800, fontSize: 16 }}>Maximum</span>
            </a>
            <button
              className="ad-burger ad-btn"
              aria-expanded={menuOpen}
              aria-controls="ad-nav"
              aria-label="Мәзір"
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: "none",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 8,
                color: C.white,
                cursor: "pointer",
                padding: "6px 10px",
                fontSize: 16,
              }}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          <nav id="ad-nav" className={menuOpen ? "ad-nav open" : "ad-nav"} style={{ marginTop: 22 }}>
            {SECTIONS.map((s) => (
              <NavLink
                key={s.to}
                to={s.to}
                className={({ isActive }) => (isActive ? "ad-navlink active" : "ad-navlink")}
                onClick={() => setMenuOpen(false)}
              >
                {s.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ marginTop: 26, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.14)" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12.5, marginBottom: 8, wordBreak: "break-all" }}>
              {user?.email}
            </div>
            <Button
              variant="ghost"
              onClick={logout}
              style={{ color: C.white, borderColor: "rgba(255,255,255,0.3)", padding: "8px 14px", fontSize: 13.5 }}
            >
              Шығу
            </Button>
          </div>
        </aside>

        <main className="ad-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
