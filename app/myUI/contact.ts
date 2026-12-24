// How customers reach the studio: a WhatsApp number, an email address, or both,
// in the setting NEXT_PUBLIC_CONTACT (see the README). While it is empty, the
// page shows no order buttons at all.
const parts = (process.env.NEXT_PUBLIC_CONTACT ?? "")
  .split(",")
  .map((part) => part.trim());

const email = parts.find((part) => /^\S+@\S+\.\S+$/.test(part));
const number = parts
  .filter((part) => !part.includes("@"))
  .map((part) => part.replace(/\D/g, "").replace(/^0(?=\d{9}$)/, "254"))
  .find((digits) => digits.length >= 10 && digits.length <= 15);

export const canOrder = Boolean(email || number);

/** The ways to order, with a first message that names the piece. */
export function orderLinks(piece?: string) {
  const text = piece
    ? `Hello Bahari Studio, I would like to order the ${piece}.`
    : "Hello Bahari Studio, I would like to order a piece.";
  const links: { label: string; href: string }[] = [];
  if (number) {
    links.push({
      label: "Order with WhatsApp",
      href: `https://wa.me/${number}?text=${encodeURIComponent(text)}`,
    });
  }
  if (email) {
    links.push({
      label: "Order by email",
      href: `mailto:${email}?subject=${encodeURIComponent(
        piece ?? "Order"
      )}&body=${encodeURIComponent(text)}`,
    });
  }
  return links;
}
