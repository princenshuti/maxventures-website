import { ChevronDown } from "lucide-react";

export function Faq({
  items,
  groupName = "faq",
}: {
  items: { q: string; a: string }[];
  groupName?: string;
}) {
  return (
    <div className="divide-y divide-edge rounded-2xl border border-edge bg-panel shadow-card">
      {items.map((item) => (
        <details key={item.q} name={groupName} className="group px-6 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-(family-name:--font-display) font-medium text-bright transition-colors hover:text-brand-300 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              className="h-5 w-5 shrink-0 text-brand-300 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[72ch] pt-2 pb-2 leading-relaxed text-dim">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
