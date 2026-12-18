export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

/** Estimated fare. A round trip charges both directions. */
export const fare = (km, perKm, round) => km * (round ? 2 : 1) * perKm;

export function bookingMessage(place, { route, car, round, total }, { name, pickup, date, time }) {
  return [
    `Cab request for ${place}`,
    `Name: ${name.trim()}`,
    `Pickup: ${pickup.trim()}`,
    `Drop: ${route}`,
    `Trip: ${round ? "Round trip" : "One way"}`,
    `Car: ${car}`,
    `Date: ${date.split("-").reverse().join("-")}`,
    `Time: ${time}`,
    `Estimated fare: Rs ${total}`,
  ].join("\n");
}

/** WhatsApp text for a question from the Contact page. */
export function questionMessage(place, { name, topic, message }) {
  return [`Question for ${place}`, `Name: ${name.trim()}`, `About: ${topic}`, "", message.trim()].join("\n");
}
