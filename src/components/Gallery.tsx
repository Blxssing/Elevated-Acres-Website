import type { GalleryImage } from "@/content/listings/types";

/** Swipeable on phones, a grid on larger screens. Each picture opens full size. */
export function Gallery({ images }: { images: GalleryImage[] }) {
  if (images.length === 0) return null;
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
      {images.map((img, i) => (
        <li key={`${img.src}-${i}`} className="w-[85%] shrink-0 snap-start sm:w-auto">
          <figure>
            <a href={img.src} className="relative block overflow-hidden rounded-[var(--radius-plot)] bg-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] h-auto w-full object-cover"
              />
              <span className="sr-only"> (open full size)</span>
            </a>
            <figcaption className="mt-2 text-[0.9375rem] leading-snug text-muted">{img.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
