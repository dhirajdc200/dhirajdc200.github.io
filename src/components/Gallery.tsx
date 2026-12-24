import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ImageAsset } from "../types/content";
import { ContentImage } from "./ContentImage";

/** Thumbnails that open in a full-size viewer. Works with Escape and the arrow keys. */
export function Gallery({ images }: { images: ImageAsset[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const image = images[current];
  const move = (by: number) => setCurrent((i) => (i + by + images.length) % images.length);
  const control = "grid size-12 place-items-center rounded-full bg-[#17243a] text-[#f1f5f9] hover:bg-[#2a3c5a]";

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {images.map((img, i) => (
          <li key={img.name}>
            <button
              type="button"
              onClick={() => {
                setCurrent(i);
                dialog.current?.showModal();
              }}
              className="block w-full text-left"
              aria-label={`Enlarge image: ${img.caption ?? img.alt}`}
            >
              <span className="block aspect-[16/10] overflow-hidden border border-line bg-surface transition-colors hover:border-accent">
                <ContentImage image={img} sizes="(min-width: 640px) 400px, 92vw" className="h-full w-full object-cover object-top" />
              </span>
              {img.caption && <span className="mt-2 block text-[0.9375rem] text-muted">{img.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Image viewer"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="flex flex-col gap-4 p-2">
          <div className="flex items-center justify-between gap-4">
            <p aria-live="polite" className="text-base">
              {image.caption ?? image.alt}
              {images.length > 1 && ` (${current + 1} of ${images.length})`}
            </p>
            <div className="flex gap-2">
              {images.length > 1 && (
                <>
                  <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft /></button>
                  <button type="button" className={control} onClick={() => move(1)} aria-label="Next image"><ChevronRight /></button>
                </>
              )}
              <button type="button" className={control} onClick={() => dialog.current?.close()} aria-label="Close viewer"><X /></button>
            </div>
          </div>
          <ContentImage key={image.name} image={image} sizes="96vw" className="mx-auto max-h-[80vh] w-auto object-contain" />
        </div>
      </dialog>
    </>
  );
}
