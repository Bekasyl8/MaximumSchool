/**
 * Первичное наполнение базы Maximum School.
 *
 *   node backend/seed.mjs
 *
 * Переносит в PocketBase то, что раньше было захардкожено в MaximumSchool.jsx,
 * и загружает постеры результатов из public/assets/results/ как настоящие файлы.
 * Повторный запуск ничего не дублирует: записи ищутся по имени/баллу.
 *
 * ВНИМАНИЕ: поле year намеренно оставлено пустым — на постерах год не читается
 * однозначно, а выдумывать данные на официальном сайте нельзя. Директор
 * заполнит год через админку.
 */
import fs from "node:fs";
import path from "node:path";
import PocketBase from "pocketbase";

const PB_URL = process.env.PB_URL ?? "http://127.0.0.1:8090";
const EMAIL = process.env.PB_SUPERUSER ?? "dev@maximumschool.local";
const PASS = process.env.PB_SUPERUSER_PASS ?? "DevOnly_ChangeMe_2026!";

// Аккаунт директора для входа в админку. Пароль сменить перед публикацией!
const DIRECTOR_EMAIL = process.env.DIRECTOR_EMAIL ?? "director@maximumschool.kz";
const DIRECTOR_PASS = process.env.DIRECTOR_PASS ?? "Director_ChangeMe_2026!";

const pb = new PocketBase(PB_URL);
pb.autoCancellation(false);

const ROOT = path.resolve(import.meta.dirname, "..");

// ── данные, ранее захардкоженные в JSX ──────────────────────────────────────
const teachers = [
  { name: "Серік Аманов", role: "Математика мұғалімі", tag: "«Болашақ» түлегі" },
  { name: "Динара Қасымова", role: "Физика мұғалімі", tag: "Nazarbayev University" },
  { name: "Әсел Нұрланқызы", role: "Ағылшын тілі мұғалімі", tag: "IELTS 8.5" },
  { name: "Бекзат Оспанов", role: "Химия / Биология мұғалімі", tag: "10+ жыл тәжірибе" },
  { name: "Гүлназ Сейтова", role: "Қазақ тілі мен әдебиеті", tag: "Үздік педагог" },
  { name: "Нұрлан Ахметов", role: "Тарих мұғалімі", tag: "Ғылым магистрі" },
  { name: "Айгерім Тұрсын", role: "Информатика мұғалімі", tag: "IT ментор" },
  { name: "Мадина Жұмабек", role: "География мұғалімі", tag: "5+ жыл тәжірибе" },
];

// Считано с самих постеров public/assets/results/result-N.jpg
const results = [
  { file: "result-1.jpg", student_name: "Сәкен Нұрислам", score: 118, subjects: "Биология - Химия" },
  { file: "result-2.jpg", student_name: "Оралбай Заңғар", score: 126, subjects: "ДЖТ - Құқық" },
  { file: "result-3.jpg", student_name: "Сапаралы Меруерт", score: 115, subjects: "Қазақ тілі - Әдебиет" },
  { file: "result-4.jpg", student_name: "Сәжен Омуртай", score: 110, subjects: "Физ - Мат" },
  { file: "result-5.jpg", student_name: "Абдраев Нұрасыл", score: 105, subjects: "ДЖТ - Құқық" },
  { file: "result-6.jpg", student_name: "Әділхан Амина", score: 106, subjects: "ДЖТ - Ағылшын" },
  { file: "result-7.jpg", student_name: "Ндырысбек Есбол", score: 111, subjects: "Биология - Химия" },
  { file: "result-8.jpg", student_name: "Жумабек Уижалғас", score: 109, subjects: "Биология - Химия" },
  { file: "result-9.jpg", student_name: "Акинбек Ақелік", score: 109, subjects: "Инфо - Мат" },
];

const news = [
  {
    title: "2026–2027 оқу жылына қабылдау басталды",
    slug: "2026-2027-qabyldau",
    excerpt: "10–11 сынып оқушыларын ҰБТ мен IELTS-ке дайындау топтарына жазылу ашық.",
    body:
      "<p>Maximum School 2026–2027 оқу жылына оқушыларды қабылдауды бастады. " +
      "Топтар шектеулі, орындар толған сайын жабылады.</p>" +
      "<p>Толық ақпарат алу үшін бізге хабарласыңыз немесе сайттағы өтінім қалдырыңыз.</p>",
  },
  {
    title: "Ұстаздарымыз республикалық семинарға қатысты",
    slug: "ustazdar-seminar",
    excerpt: "Педагогтарымыз ҰБТ-ға дайындық әдістемесі бойынша тәжірибе алмасты.",
    body:
      "<p>Мектебіміздің ұстаздары республикалық семинарға қатысып, ҰБТ-ға дайындықтың " +
      "заманауи әдістемелерімен танысты.</p>",
  },
];

// Типовые разделы «Мектеп туралы» для школы РК. Директор переименует лишнее,
// удалит ненужное и добавит свои — это только стартовый каркас.
const docSections = [
  {
    title: "Лицензия",
    slug: "litsenziya",
    description: "Білім беру қызметіне арналған лицензия және оған қосымшалар.",
  },
  {
    title: "Жарғы",
    slug: "jargy",
    description: "Мектептің жарғысы және құрылтай құжаттары.",
  },
  {
    title: "Есептер",
    slug: "eseptyer",
    description: "Оқу жылы бойынша есептер мен қаржылық ақпарат.",
  },
  {
    title: "Ережелер",
    slug: "erejeler",
    description: "Ішкі тәртіп ережелері және оқушыларға арналған нұсқаулықтар.",
  },
];

// ── помощники ───────────────────────────────────────────────────────────────
async function fileFrom(absPath) {
  const buf = await fs.promises.readFile(absPath);
  return new File([buf], path.basename(absPath), { type: "image/jpeg" });
}

async function findOne(collection, filter) {
  try {
    return await pb.collection(collection).getFirstListItem(filter);
  } catch {
    return null;
  }
}

const esc = (v) => String(v).replace(/'/g, "\\'");

// ── основной сценарий ───────────────────────────────────────────────────────
async function main() {
  await pb.collection("_superusers").authWithPassword(EMAIL, PASS);
  console.log("authenticated as superuser\n");

  // 1) аккаунт директора
  const existingDirector = await findOne("users", `email = '${esc(DIRECTOR_EMAIL)}'`);
  if (existingDirector) {
    console.log(`director exists      ${DIRECTOR_EMAIL}`);
  } else {
    await pb.collection("users").create({
      email: DIRECTOR_EMAIL,
      password: DIRECTOR_PASS,
      passwordConfirm: DIRECTOR_PASS,
      name: "Мектеп әкімшілігі",
      verified: true,
    });
    console.log(`director created     ${DIRECTOR_EMAIL}`);
  }

  // 2) учителя (без фото — файлов teacher-*.jpg в проекте нет)
  let tNew = 0;
  for (const [i, t] of teachers.entries()) {
    if (await findOne("teachers", `name = '${esc(t.name)}'`)) continue;
    await pb.collection("teachers").create({ ...t, sort_order: i + 1, published: true });
    tNew++;
  }
  console.log(`teachers             +${tNew} (всего ${teachers.length}, фото не загружены)`);

  // 3) результаты ЕНТ вместе с постерами
  let rNew = 0;
  for (const [i, r] of results.entries()) {
    if (await findOne("results", `student_name = '${esc(r.student_name)}' && score = ${r.score}`)) continue;
    const abs = path.join(ROOT, "public", "assets", "results", r.file);
    const form = new FormData();
    form.append("student_name", r.student_name);
    form.append("score", String(r.score));
    form.append("subjects", r.subjects);
    form.append("sort_order", String(i + 1));
    form.append("published", "true");
    form.append("poster", await fileFrom(abs));
    await pb.collection("results").create(form);
    rNew++;
  }
  console.log(`results              +${rNew} (всего ${results.length}, постеры загружены)`);

  // 4) новости
  let nNew = 0;
  for (const n of news) {
    if (await findOne("news", `slug = '${esc(n.slug)}'`)) continue;
    await pb.collection("news").create({
      ...n,
      published_at: new Date().toISOString().replace("T", " ").slice(0, 19),
      published: true,
    });
    nNew++;
  }
  console.log(`news                 +${nNew} (всего ${news.length})`);

  // 5) разделы «Мектеп туралы» — типовой набор для школы РК.
  //    Сами документы директор загружает через админку.
  let sNew = 0;
  for (const [i, s] of docSections.entries()) {
    if (await findOne("doc_sections", `slug = '${esc(s.slug)}'`)) continue;
    await pb.collection("doc_sections").create({ ...s, sort_order: i + 1, published: true });
    sNew++;
  }
  console.log(`doc_sections         +${sNew} (всего ${docSections.length}, файлы не загружены)`);

  console.log("\ndone.");
  console.log(`\nВход в админку: ${DIRECTOR_EMAIL} / ${DIRECTOR_PASS}`);
  console.log("Пароль обязательно сменить перед публикацией сайта.");
}

main().catch((e) => {
  console.error("FAILED:", e?.response ? JSON.stringify(e.response, null, 2) : e);
  process.exit(1);
});
