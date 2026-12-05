import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/content/icons";

export type ButtonVariant = "gold" | "green" | "maroon" | "outline-light" | "outline-green";

const variants: Record<ButtonVariant, string> = {
  // Gold is for the main action on dark green only.
  gold: "bg-gold text-green-night shadow-[inset_0_-2px_0_rgba(14,42,5,0.25)] hover:brightness-105",
  green: "bg-brand-green text-white hover:bg-green-deep",
  maroon: "bg-brand-maroon text-white hover:bg-[#7a0100]",
  "outline-light": "border-2 border-white/80 text-white hover:bg-white/10",
  "outline-green": "border-2 border-brand-green text-brand-green hover:bg-mist",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: IconName;
  external?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, variant = "green", icon, external, className = "" }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[var(--radius-plot)] px-5 py-3 font-display text-[1.1875rem] font-semibold leading-none tracking-[0.01em] transition-[background-color,filter] duration-150 ${variants[variant]} ${className}`}
    >
      {icon && <Icon name={icon} className="size-5 shrink-0" />}
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
