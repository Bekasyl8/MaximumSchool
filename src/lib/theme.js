// Фирменная палитра Maximum School. Используется и публичной частью, и админкой.
export const C = {
  maroon: "#A8242A",      // фирменный красный из логотипа
  maroonDeep: "#7E1A1F",  // тёмный красный для крупных секций
  maroonInk: "#5C1116",   // самый тёмный красный фон (rewards/footer)
  red: "#C8252B",         // светлее для акцентных плашек
  gold: "#C9A227",        // основное металлическое золото
  goldLight: "#E8C766",   // светлый блик золота
  goldDeep: "#9A7B16",    // тень золота / золотой текст на белом
  cream: "#FBF7EF",       // тёплый кремовый фон с золотистым подтоном
  ink: "#1B1410",         // почти чёрный текст
  mute: "#6E6157",        // приглушённый текст
  line: "rgba(28,20,16,0.10)",
  goldLine: "rgba(201,162,39,0.30)", // тонкий золотой разделитель
  white: "#FFFFFF",
  // служебные цвета состояний (только админка)
  ok: "#2E7D4F",
  warn: "#B4690E",
  danger: "#B3261E",
};

// металлический градиент золота (для чисел и featured-карточки)
export const GOLD_GRAD = `linear-gradient(135deg, ${C.goldLight} 0%, ${C.gold} 48%, ${C.goldDeep} 100%)`;

export const FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";
