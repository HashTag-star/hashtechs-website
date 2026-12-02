import { cn } from "@/lib/utils";
import type { Photo as PhotoData } from "@/data/photos";
import { UNSPLASH_HOME } from "@/data/photos";

// Unsplash image URLs accept a width parameter; ask for the size we need (still hotlinked, never re-hosted).
const sized = (url: string, w: number) => url.replace(/([?&])w=\d+/, `$1w=${w}`);

/**
 * TEMP_IMAGE: temporary Unsplash stand-in. Always renders its credit beside the photo.
 * `data-temp-image` marks every temporary photo so it can be found and replaced before launch.
 */
export function TempPhoto({
  photo,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  ratio = "aspect-[4/3]",
  className,
  eager = false,
}: {
  photo: PhotoData;
  sizes?: string;
  ratio?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={cn("overflow-hidden rounded-xl border bg-muted", className)} data-temp-image="true">
      <img
        src={sized(photo.regular, 800)}
        srcSet={`${sized(photo.regular, 480)} 480w, ${sized(photo.regular, 800)} 800w, ${sized(photo.regular, 1080)} 1080w`}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("w-full object-cover", ratio)}
        style={{ backgroundColor: photo.color }}
      />
      <figcaption className="flex flex-wrap items-center gap-x-2 border-t bg-card px-3 py-2 text-xs text-muted-foreground">
        <span className="mono-label text-[0.65rem]">Temporary photo</span>
        <span>
          by{" "}
          <a className="underline underline-offset-2 hover:text-foreground" href={photo.photographerUrl} target="_blank" rel="noreferrer">
            {photo.photographer}
          </a>{" "}
          on{" "}
          <a className="underline underline-offset-2 hover:text-foreground" href={UNSPLASH_HOME} target="_blank" rel="noreferrer">
            Unsplash
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
