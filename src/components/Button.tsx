import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/content/icons";

/**
 * primary: brand green, the main action on ivory.
 * gold: the single main action on a dark forest band.
 * secondary: charcoal outline on ivory.
 * light: ivory outline on dark bands and over media.
 * Legacy names (green, maroon, outline-green, outline-light) map onto these.
 */
export type ButtonVariant =
  | "primary"
  | "gold"
  | "secondary"
  | "light"
  | "green"
  | "maroon"
  | "outline-green"
  | "outline-light";

const styles = {
  primary: "bg-brand-green text-white hover:bg-forest-800",
  gold: "bg-gold-400 text-forest-950 hover:bg-[#d4b37c]",
  secondary: "border border-charcoal-900/80 text-charcoal-900 hover:bg-charcoal-900 hover:text-ivory-50",
  light: "border border-ivory-50/70 text-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
} as const;

const alias: Record<ButtonVariant, keyof typeof styles> = {
  primary: "primary",
  gold: "gold",
  secondary: "secondary",
  light: "light",
  green: "primary",
  maroon: "primary",
  "outline-green": "secondary",
  "outline-light": "light",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: IconName;
  external?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", icon, external, className = "" }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[var(--radius-control)] px-6 py-3 text-[0.9375rem] font-semibold leading-none tracking-[0.02em] transition-colors duration-200 ease-[var(--ease-out-quiet)] ${styles[alias[variant]]} ${className}`}
    >
      {icon && <Icon name={icon} className="size-[1.125rem] shrink-0" />}
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** An inline text link with an arrow, for "see all" style actions. */
export function ArrowLink({
  href,
  children,
  tone = "light",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const colour = tone === "dark" ? "text-ivory-50" : "text-charcoal-900";
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center gap-2 text-[0.9375rem] font-semibold ${colour} ${className}`}
    >
      <span className="link-quiet">{children}</span>
      <Icon
        name="arrowRight"
        className="size-4 transition-transform duration-200 ease-[var(--ease-out-quiet)] group-hover:translate-x-1"
      />
    </a>
  );
}
