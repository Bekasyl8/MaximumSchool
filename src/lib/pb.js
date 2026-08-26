import PocketBase from "pocketbase";

// В разработке фронтенд на :5173, а PocketBase на :8090.
// В продакшене PocketBase сам раздаёт собранный SPA из backend/pb_public,
// поэтому API оказывается на том же origin — CORS не нужен.
const PB_URL =
  import.meta.env.VITE_PB_URL ||
  (import.meta.env.DEV ? "http://127.0.0.1:8090" : window.location.origin);

export const pb = new PocketBase(PB_URL);

// Отменять запросы при размонтировании компонента нам не нужно: React StrictMode
// в dev монтирует дважды, и автоотмена ломает первый запрос.
pb.autoCancellation(false);

/** Абсолютный URL загруженного файла. thumb — например "600x0" (ресайз на сервере). */
export function fileUrl(record, filename, thumb) {
  if (!record || !filename) return null;
  return pb.files.getURL(record, filename, thumb ? { thumb } : undefined);
}

/** Телефон -> формат для ссылки wa.me (только цифры). */
export function waDigits(phone) {
  return String(phone).replace(/\D/g, "");
}
