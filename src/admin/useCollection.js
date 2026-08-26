import { useCallback, useEffect, useState } from "react";
import { pb } from "../lib/pb.js";

/** Человекочитаемый текст ошибки PocketBase (иначе прилетает [object Object]). */
export function errText(e) {
  const data = e?.response?.data;
  if (data && typeof data === "object") {
    const parts = Object.entries(data).map(([field, info]) => `${field}: ${info?.message ?? info}`);
    if (parts.length) return parts.join("; ");
  }
  return e?.response?.message || e?.message || "Белгісіз қате";
}

/**
 * Загрузка и перезагрузка списка записей коллекции.
 * Директор авторизован, поэтому видит и черновики (published = false).
 */
export function useCollection(name, sort = "-created") {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setError("");
    try {
      const list = await pb.collection(name).getFullList({ sort });
      setItems(list);
    } catch (e) {
      setError(errText(e));
    } finally {
      setLoading(false);
    }
  }, [name, sort]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, loading, error, setError, reload };
}
