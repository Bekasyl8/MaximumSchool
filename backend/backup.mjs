/**
 * Снять бэкап базы и скачать его за пределы pb_data.
 *
 *   node backend/backup.mjs            → в папку ./backups рядом с проектом
 *   node backend/backup.mjs D:\copies  → в указанную папку
 *
 * PocketBase и сам делает ночные архивы (см. setup-schema.mjs), но хранит их
 * внутри pb_data. Если умрёт диск — пропадут и база, и её копии, поэтому
 * этот скрипт вытаскивает архив наружу: на другой диск, флешку или в облако.
 *
 * Переменные окружения: PB_URL, PB_SUPERUSER, PB_SUPERUSER_PASS.
 */
import fs from "node:fs";
import path from "node:path";
import PocketBase from "pocketbase";

const PB_URL = process.env.PB_URL ?? "http://127.0.0.1:8090";
const EMAIL = process.env.PB_SUPERUSER ?? "dev@maximumschool.local";
const PASS = process.env.PB_SUPERUSER_PASS ?? "DevOnly_ChangeMe_2026!";
const KEEP = Number(process.env.BACKUP_KEEP ?? 14); // сколько архивов хранить снаружи

const ROOT = path.resolve(import.meta.dirname, "..");
const outDir = path.resolve(process.argv[2] ?? path.join(ROOT, "backups"));

const pb = new PocketBase(PB_URL);
pb.autoCancellation(false);

const mb = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;

async function main() {
  await pb.collection("_superusers").authWithPassword(EMAIL, PASS);

  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  const name = `maximum-${stamp}.zip`;

  console.log("создаю снимок базы…");
  await pb.backups.create(name);

  // Ссылка одноразовая и живёт недолго — скачиваем сразу.
  const token = await pb.files.getToken();
  const url = pb.backups.getDownloadURL(token, name);

  const res = await fetch(url);
  if (!res.ok) throw new Error(`не удалось скачать архив: HTTP ${res.status}`);

  fs.mkdirSync(outDir, { recursive: true });
  const dest = path.join(outDir, name);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));

  console.log(`сохранено: ${dest}  (${mb(fs.statSync(dest).size)})`);

  // Чистим старые копии, чтобы папка не росла бесконечно.
  const old = fs
    .readdirSync(outDir)
    .filter((f) => /^maximum-.*\.zip$/.test(f))
    .sort()
    .reverse()
    .slice(KEEP);

  for (const f of old) {
    fs.unlinkSync(path.join(outDir, f));
    console.log(`удалён старый архив: ${f}`);
  }

  const kept = fs.readdirSync(outDir).filter((f) => /^maximum-.*\.zip$/.test(f)).length;
  console.log(`\nготово. Архивов в папке: ${kept} (храним ${KEEP}).`);
}

main().catch((e) => {
  console.error("ОШИБКА:", e?.response ? JSON.stringify(e.response, null, 2) : e.message ?? e);
  process.exit(1);
});
