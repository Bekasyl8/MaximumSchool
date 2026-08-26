// Контакты школы. Меняются в одном месте.
export const SCHOOL = {
  phone: "+7 705 520 76 10",
  // Номер, на который уходит заявка в WhatsApp (только цифры, с кодом страны).
  whatsapp: "77055207610",
  addr: "Самал-1, Сүлейменов 17 (Қазиев 80/1), Шымкент",
  workHours: "Дс–Сб: 09:00–19:00",
};

/**
 * Текст заявки для WhatsApp.
 * Сервер не может писать в WhatsApp сам (для этого нужен Business Cloud API),
 * поэтому мы формируем готовое сообщение, а отправляет его сам посетитель —
 * заявка приходит в WhatsApp школы с его настоящего номера.
 */
export function leadWhatsAppLink({ name, phone, klass }) {
  const text =
    `Сәлеметсіз бе! Maximum School сайты арқылы өтінім қалдырамын.\n\n` +
    `Аты-жөні: ${name}\n` +
    `Телефон: ${phone}\n` +
    `Сынып: ${klass}`;
  return `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;
}
