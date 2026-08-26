import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";

// Главная грузится сразу, остальные вкладки и админка — отдельными чанками,
// чтобы посетитель не скачивал весь сайт ради одной страницы.
const Why = lazy(() => import("./pages/Why.jsx"));
const Program = lazy(() => import("./pages/Program.jsx"));
const Results = lazy(() => import("./pages/Results.jsx"));
const Teachers = lazy(() => import("./pages/Teachers.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NewsList = lazy(() => import("./pages/NewsList.jsx"));
const NewsItem = lazy(() => import("./pages/NewsItem.jsx"));
const DocsIndex = lazy(() => import("./pages/Docs.jsx").then((m) => ({ default: m.DocsIndex })));
const DocsSection = lazy(() => import("./pages/Docs.jsx"));

const AdminApp = lazy(() => import("./admin/AdminApp.jsx"));
const AdminTeachers = lazy(() => import("./admin/Teachers.jsx"));
const AdminResults = lazy(() => import("./admin/Results.jsx"));
const AdminNews = lazy(() => import("./admin/News.jsx"));
const AdminDocs = lazy(() => import("./admin/Docs.jsx"));
const AdminLeads = lazy(() => import("./admin/Leads.jsx"));

const Loading = () => (
  <div style={{ padding: 60, textAlign: "center", fontFamily: "system-ui", color: "#6E6157" }}>
    Жүктелуде…
  </div>
);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          {/* Публичный сайт: общая шапка с вкладками и футер для всех страниц */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/nege-biz" element={<Why />} />
            <Route path="/bagdarlama" element={<Program />} />
            <Route path="/natijeler" element={<Results />} />
            <Route path="/ustazdar" element={<Teachers />} />
            <Route path="/bailanys" element={<Contact />} />
            <Route path="/janalyqtar" element={<NewsList />} />
            <Route path="/janalyqtar/:slug" element={<NewsItem />} />
            <Route path="/mektep-turaly" element={<DocsIndex />} />
            <Route path="/mektep-turaly/:slug" element={<DocsSection />} />
          </Route>

          {/* Панель управления — свой каркас, без публичной шапки */}
          <Route path="/admin" element={<AdminApp />}>
            <Route index element={<Navigate to="/admin/ustazdar" replace />} />
            <Route path="ustazdar" element={<AdminTeachers />} />
            <Route path="natijeler" element={<AdminResults />} />
            <Route path="janalyqtar" element={<AdminNews />} />
            <Route path="mektep-turaly" element={<AdminDocs />} />
            <Route path="otinimder" element={<AdminLeads />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
);
