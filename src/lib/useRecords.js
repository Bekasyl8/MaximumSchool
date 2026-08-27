import { useEffect, useState } from "react";
import { pb } from "./pb.js";

/**
 * Публичный список записей из PocketBase.
 *
 * Возвращает null, пока данные грузятся, и [] если бэкенд недоступен —
 * страница в этом случае продолжает работать, просто без этого блока.
 *
 * Все параметры примитивные: объект в зависимостях useEffect каждый раз
 * был бы новым и запрос уходил бы в бесконечный цикл.
 *
 * @param {string} name    имя коллекции; пустая строка = не загружать
 * @param {string} sort    поле сортировки
 * @param {number} limit   0 = загрузить все записи
 * @param {string} fields  список нужных полей через запятую (меньше трафика)
 * @param {string} extra   дополнительное условие фильтра
 */
export function useRecords(name, sort = "sort_order", limit = 0, fields = "", extra = "") {
  const [items, setItems] = useState(null);

  useEffect(() => {
    if (!name) { setItems(null); return; }

    let alive = true;
    const filter = extra ? `published = true && (${extra})` : "published = true";
    const opts = { filter, sort };
    if (fields) opts.fields = fields;

    const request = limit
      ? pb.collection(name).getList(1, limit, opts).then((r) => r.items)
      : pb.collection(name).getFullList(opts);

    request
      .then((v) => { if (alive) setItems(v); })
      .catch(() => { if (alive) setItems([]); });

    return () => { alive = false; };
  }, [name, sort, limit, fields, extra]);

  return items;
}

/**
 * Сколько опубликованных документов в каждом разделе.
 *
 * Тянем только поле section: полные записи весили бы в десятки раз больше,
 * а в шапке нужны лишь цифры рядом с названием раздела.
 */
export function useDocCounts() {
  const rows = useRecords("documents", "sort_order", 0, "section");
  if (rows === null) return null;
  const counts = {};
  for (const r of rows) counts[r.section] = (counts[r.section] ?? 0) + 1;
  return counts;
}
