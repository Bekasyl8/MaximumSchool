// Минимальный санитайзер HTML по белому списку.
//
// Текст новостей пишут только авторизованные директора, и при сохранении мы уже
// экранируем «<». Но выводить HTML на публичной странице без фильтрации всё равно
// нельзя: запись могла быть создана через встроенную панель PocketBase, а один
// вставленный <script> или <img onerror> — это XSS на официальном сайте школы.

const ALLOWED_TAGS = new Set(["P", "BR", "STRONG", "B", "EM", "I", "U", "UL", "OL", "LI", "A", "H3", "H4"]);
const ALLOWED_ATTRS = { A: ["href"] };

// У этих тегов выбрасываем и содержимое: текст <script> хоть и не выполнится,
// но иначе попадёт на страницу как видимый мусор.
const DROP_ENTIRELY = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME", "OBJECT", "EMBED", "TEMPLATE", "SVG", "MATH"]);

/** Разрешаем только безопасные схемы ссылок. */
function safeHref(value) {
  const v = String(value).trim();
  return /^(https?:|mailto:|tel:|\/)/i.test(v) && !/^javascript:/i.test(v) ? v : null;
}

function clean(node, out) {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      out.appendChild(child.cloneNode());
      continue;
    }
    if (child.nodeType !== Node.ELEMENT_NODE) continue;

    if (DROP_ENTIRELY.has(child.tagName)) continue; // вместе с содержимым

    if (!ALLOWED_TAGS.has(child.tagName)) {
      // Тег не разрешён — выбрасываем сам тег, но сохраняем его текст.
      clean(child, out);
      continue;
    }

    const el = document.createElement(child.tagName.toLowerCase());
    for (const attr of ALLOWED_ATTRS[child.tagName] ?? []) {
      const raw = child.getAttribute(attr);
      if (attr === "href" && raw) {
        const href = safeHref(raw);
        if (href) {
          el.setAttribute("href", href);
          el.setAttribute("rel", "noopener noreferrer nofollow");
          if (!href.startsWith("/")) el.setAttribute("target", "_blank");
        }
      } else if (raw) {
        el.setAttribute(attr, raw);
      }
    }
    clean(child, el);
    out.appendChild(el);
  }
}

/** Возвращает безопасную HTML-строку, пригодную для dangerouslySetInnerHTML. */
export function sanitizeHtml(html) {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(String(html), "text/html");
  const result = document.createElement("div");
  clean(doc.body, result);
  return result.innerHTML;
}
