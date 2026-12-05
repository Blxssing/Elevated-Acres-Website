import { icons, type IconName } from "@/content/icons";

type Props = { name: IconName; className?: string; title?: string };

/** Static, trusted icon markup from src/content/icons.ts. Decorative unless a title is given. */
export function Icon({ name, className = "size-5", title }: Props) {
  const icon = icons[name];
  return (
    <svg
      viewBox={icon.viewBox}
      className={className}
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
