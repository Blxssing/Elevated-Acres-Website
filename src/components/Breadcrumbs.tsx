import { Icon } from "@/components/Icon";

type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.9375rem] text-white/85">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevronRight" className="size-4 text-gold-light" />}
            {c.href ? (
              <a href={c.href} className="inline-flex min-h-8 items-center underline underline-offset-4 hover:text-white">
                {c.label}
              </a>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
