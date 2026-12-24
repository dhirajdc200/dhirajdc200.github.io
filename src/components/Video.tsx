import { useState } from "react";
import { Play } from "lucide-react";

/** Local files play directly. Hosted videos load only after a click, so no third party is contacted before that. */
export function Video({ title, src }: { title: string; src: string }) {
  const [active, setActive] = useState(false);
  const frame = "aspect-video w-full overflow-hidden  border border-line bg-[#0b1322]";
  if (src.startsWith("/")) return <video controls preload="metadata" src={src} title={title} className={frame} />;
  if (active) return <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className={frame} />;
  return (
    <button type="button" onClick={() => setActive(true)} className={`${frame} flex flex-col items-center justify-center gap-3 text-[#f1f5f9]`}>
      <Play size={40} aria-hidden="true" />
      <span>Play video: {title}</span>
    </button>
  );
}
