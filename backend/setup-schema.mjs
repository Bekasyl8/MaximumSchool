/**
 * Схема базы Maximum School для PocketBase.
 *
 * Идемпотентный скрипт: создаёт коллекции, а если они уже есть — обновляет
 * поля и правила доступа. Запуск:
 *
 *   node backend/setup-schema.mjs
 *
 * Требует поднятый PocketBase и переменные PB_URL / PB_SUPERUSER / PB_SUPERUSER_PASS
 * (по умолчанию — локальные dev-значения).
 */
import PocketBase from "pocketbase";

const PB_URL = process.env.PB_URL ?? "http://127.0.0.1:8090";
const EMAIL = process.env.PB_SUPERUSER ?? "dev@maximumschool.local";
const PASS = process.env.PB_SUPERUSER_PASS ?? "DevOnly_ChangeMe_2026!";

const pb = new PocketBase(PB_URL);
pb.autoCancellation(false);

// ── общие куски ─────────────────────────────────────────────────────────────
const stamps = [
  { name: "created", type: "autodate", onCreate: true, onUpdate: false },
  { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
];

const image = (name, required = false) => ({
  name,
  type: "file",
  required,
  maxSelect: 1,
  maxSize: 5 * 1024 * 1024, // 5 МБ
  mimeTypes: ["image/jpeg", "image/png", "image/webp"],
});

// Документ школы. Кроме PDF разрешаем сканы картинкой — их часто присылают так.
const docFile = (name, required = true) => ({
  name,
  type: "file",
  required,
  maxSelect: 1,
  maxSize: 25 * 1024 * 1024, // 25 МБ — сканы бывают тяжёлыми
  mimeTypes: ["application/pdf", "image/jpeg", "image/png"],
});

// Публично видно только опубликованное; менять может лишь авторизованный директор.
const publicReadAuthWrite = {
  listRule: "published = true",
  viewRule: "published = true",
  createRule: '@request.auth.id != ""',
  updateRule: '@request.auth.id != ""',
  deleteRule: '@request.auth.id != ""',
};

// ── коллекции ───────────────────────────────────────────────────────────────
const collections = [
  {
    name: "teachers", // Ұстаздар
    type: "base",
    fields: [
      { name: "name", type: "text", required: true, max: 120 },
      { name: "role", type: "text", required: true, max: 160 },
      { name: "tag", type: "text", max: 80 },
      image("photo"),
      // Подробная карточка педагога (открывается по клику на сайте).
      // Списки хранятся построчно: одна строка — одна запись.
      { name: "quote", type: "text", max: 500 },
      { name: "education", type: "text", max: 800 },
      { name: "experience", type: "text", max: 800 },
      { name: "achievement", type: "text", max: 400 },
      { name: "achievement_value", type: "text", max: 24 },
      { name: "sort_order", type: "number" },
      { name: "published", type: "bool" },
      ...stamps,
    ],
    ...publicReadAuthWrite,
  },
  {
    name: "results", // ҰБТ нәтижелері
    type: "base",
    fields: [
      { name: "student_name", type: "text", required: true, max: 120 },
      { name: "score", type: "number", required: true, min: 0, max: 140 },
      { name: "subjects", type: "text", max: 120 },
      { name: "year", type: "number", min: 2000, max: 2100 },
      image("poster"),
      { name: "sort_order", type: "number" },
      { name: "published", type: "bool" },
      ...stamps,
    ],
    ...publicReadAuthWrite,
  },
  {
    name: "news", // Жаңалықтар
    type: "base",
    fields: [
      { name: "title", type: "text", required: true, max: 200 },
      { name: "slug", type: "text", required: true, max: 200, pattern: "^[a-z0-9-]+$" },
      { name: "excerpt", type: "text", max: 400 },
      { name: "body", type: "editor" },
      image("cover"),
      { name: "published_at", type: "date" },
      { name: "published", type: "bool" },
      ...stamps,
    ],
    indexes: ["CREATE UNIQUE INDEX idx_news_slug ON news (slug)"],
    ...publicReadAuthWrite,
  },
  {
    name: "leads", // Өтінімдер (заявки с формы)
    type: "base",
    fields: [
      { name: "name", type: "text", required: true, max: 120 },
      { name: "phone", type: "text", required: true, max: 32 },
      { name: "klass", type: "text", max: 8 },
      {
        name: "status",
        type: "select",
        maxSelect: 1,
        values: ["new", "contacted", "enrolled", "rejected"],
      },
      { name: "note", type: "text", max: 500 },
      ...stamps,
    ],
    // Заявку может отправить любой посетитель, но ПРОЧИТАТЬ — только директор:
    // это персональные данные, публичного доступа к ним быть не должно.
    listRule: '@request.auth.id != ""',
    viewRule: '@request.auth.id != ""',
    createRule: "",
    updateRule: '@request.auth.id != ""',
    deleteRule: '@request.auth.id != ""',
  },
  {
    name: "doc_sections", // Мектеп туралы: разделы документов
    type: "base",
    fields: [
      { name: "title", type: "text", required: true, max: 160 },
      { name: "slug", type: "text", required: true, max: 160, pattern: "^[a-z0-9-]+$" },
      { name: "description", type: "text", max: 400 },
      { name: "sort_order", type: "number" },
      { name: "published", type: "bool" },
      ...stamps,
    ],
    indexes: ["CREATE UNIQUE INDEX idx_doc_sections_slug ON doc_sections (slug)"],
    ...publicReadAuthWrite,
  },
  // documents создаётся отдельно: полю-связи нужен id уже существующей doc_sections.
];

// Коллекции, которым нужен id другой коллекции (связи).
const linkedCollections = (ids) => [
  {
    name: "documents", // Құжаттар — файлы внутри раздела
    type: "base",
    fields: [
      { name: "title", type: "text", required: true, max: 200 },
      {
        name: "section",
        type: "relation",
        required: true,
        collectionId: ids.get("doc_sections"),
        maxSelect: 1,
        // Удалили раздел — вместе с ним уходят и его документы.
        cascadeDelete: true,
      },
      docFile("file"),
      { name: "note", type: "text", max: 300 },
      { name: "sort_order", type: "number" },
      { name: "published", type: "bool" },
      ...stamps,
    ],
    ...publicReadAuthWrite,
  },
];

// ── применение ──────────────────────────────────────────────────────────────
async function main() {
  await pb.collection("_superusers").authWithPassword(EMAIL, PASS);
  console.log("authenticated as superuser");

  const apply = async (defs) => {
    const existing = await pb.collections.getFullList();
    const byName = new Map(existing.map((c) => [c.name, c]));
    for (const def of defs) {
      const found = byName.get(def.name);
      if (found) {
        await pb.collections.update(found.id, def);
        console.log(`updated  ${def.name}`);
      } else {
        await pb.collections.create(def);
        console.log(`created  ${def.name}`);
      }
    }
  };

  await apply(collections);

  // Второй проход: коллекции со связями — id родителя уже известен.
  const ids = new Map((await pb.collections.getFullList()).map((c) => [c.name, c.id]));
  await apply(linkedCollections(ids));

  // Директора логинятся через встроенную auth-коллекцию users.
  // Публичная регистрация запрещена: аккаунты создаёт только суперпользователь.
  const users = (await pb.collections.getFullList()).find((c) => c.name === "users");
  if (users) {
    await pb.collections.update(users.id, {
      createRule: null, // никакой самостоятельной регистрации
      listRule: '@request.auth.id != ""',
      viewRule: '@request.auth.id != ""',
      updateRule: "@request.auth.id = id",
      deleteRule: null,
    });
    console.log("locked down users (no public signup)");
  }

  // Ежедневный бэкап силами самого PocketBase: снимок делается корректно,
  // с учётом WAL, в отличие от копирования файлов на ходу.
  // 03:20 каждую ночь, храним последние 7 архивов.
  await pb.settings.update({
    backups: { cron: "20 3 * * *", cronMaxKeep: 7 },
  });
  console.log("enabled nightly backups (03:20, keep 7)");

  console.log("\ndone.");
}

main().catch((e) => {
  console.error("FAILED:", e?.response ? JSON.stringify(e.response, null, 2) : e);
  process.exit(1);
});
