import { site } from "@/content/site";

/** The society's logo, exported from assets/logo-original.jpg at 180, 360 and 720px wide. */
export function Logo({ className = "h-14 w-auto", preload = false }: { className?: string; preload?: boolean }) {
  return (
    // A plain img: images are pre-sized for static export, and srcset picks the right width.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo-180.webp"
      srcSet="/brand/logo-180.webp 180w, /brand/logo-360.webp 360w, /brand/logo-720.webp 720w"
      sizes="(min-width: 1024px) 112px, 92px"
      width={180}
      height={121}
      alt={site.name}
      className={className}
      decoding="async"
      fetchPriority={preload ? "high" : undefined}
      loading={preload ? "eager" : "lazy"}
    />
  );
}
