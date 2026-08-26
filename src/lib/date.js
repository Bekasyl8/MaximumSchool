// В браузерах нет данных о казахских названиях месяцев: toLocaleDateString("kk-KZ")
// возвращает технический фолбэк вида «2026 M08 25». Поэтому формируем дату сами.
const MONTHS_KZ = [
  "қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым",
  "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан",
];

/** Дата в казахском формате: «25 тамыз 2026». Пустая строка, если даты нет. */
export function fmtDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(+d)) return "";
  return `${d.getDate()} ${MONTHS_KZ[d.getMonth()]} ${d.getFullYear()}`;
}
