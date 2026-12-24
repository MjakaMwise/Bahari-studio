import { orderLinks } from "@/app/myUI/contact";

// Shows nothing while NEXT_PUBLIC_CONTACT is empty.
export default function OrderLinks({ piece }: { piece?: string }) {
  const links = orderLinks(piece);
  if (links.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-3 ${piece ? "" : "justify-center"}`}>
      {links.map(({ label, href }, index) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("https:") ? "_blank" : undefined}
          rel="noopener"
          className={`rounded-full border border-[#2c3e50] px-6 py-3 font-sans text-base font-semibold transition hover:opacity-80 ${
            index === 0 ? "bg-[#2c3e50] text-white" : "text-[#2c3e50]"
          }`}
        >
          {label}
        </a>
      ))}
    </div>
  );
}
