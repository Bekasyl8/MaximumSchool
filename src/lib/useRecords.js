import { useEffect, useState } from "react";
import { pb } from "./pb.js";

/**
 * Публичный список записей из PocketBase.
 *
 * Возвращает null, пока данные грузятся, и [] если бэкенд недоступен —
 * страница в этом случае продолжает работать, просто без этого блока.
 *
 * @param {string} name   имя коллекции
 * @param {string} sort   поле сортировки
 * @param {number} limit  0 = загрузить все записи
 */
export function useRecords(name, sort = "sort_order", limit = 0) {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let alive = true;
    const opts = { filter: "published = true", sort };
    const request = limit
      ? pb.collection(name).getList(1, limit, opts).then((r) => r.items)
      : pb.collection(name).getFullList(opts);

    request
      .then((v) => { if (alive) setItems(v); })
      .catch(() => { if (alive) setItems([]); });

    return () => { alive = false; };
  }, [name, sort, limit]);

  return items;
}
