/**
 * Everything that reacts to the visitor: gliding scroll, the cursor, the pull of
 * round buttons, the letters of the name and the reveals. The site works fully
 * without it, and none of it starts for visitors who ask for less motion.
 */
import type Lenis from "lenis";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let glide: Lenis | undefined;
let observer: IntersectionObserver | undefined;

/** Things that unwrap when they come into view. */
const revealed = "main h2:has(.w), main .frame, main .tile, main [data-reveal]";

/** Call after each navigation. Only hides what is still below the screen, so nothing can stay hidden by accident. */
export function observeReveals() {
  if (still()) return;
  observer ??= new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.removeAttribute("data-wait");
      observer!.unobserve(target);
    }
    // The tall top margin counts everything above the screen too, for visitors who jump ahead.
  }, { rootMargin: "1000000px 0px -12% 0px" });
  observer.disconnect();
  for (const el of document.querySelectorAll(revealed)) {
    if (el.getBoundingClientRect().top < innerHeight) el.removeAttribute("data-wait");
    else {
      el.setAttribute("data-wait", "");
      observer.observe(el);
    }
  }
}

/** Stops a glide left over from the previous page. */
export const settleScroll = () => glide?.scrollTo(scrollY, { immediate: true, force: true });

export function startMotion() {
  if (still() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  let stopped = false;

  import("lenis").then(({ default: Lenis }) => {
    if (!stopped) glide = new Lenis({ autoRaf: true, lerp: 0.09, anchors: true, prevent: (node) => !!node.closest("dialog") });
  });

  const cursor = document.querySelector<HTMLElement>(".cursor")!;
  const label = cursor.firstElementChild as HTMLElement;
  const at = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  let magnet: HTMLElement | null = null;
  let frame = 0;

  const draw = () => {
    eased.x += (at.x - eased.x) * 0.16;
    eased.y += (at.y - eased.y) * 0.16;
    cursor.style.translate = `${eased.x}px ${eased.y}px`;

    const hero = document.querySelector<HTMLElement>(".hero");
    if (hero && scrollY < innerHeight) {
      hero.style.setProperty("--px", String((eased.x / innerWidth) * 2 - 1));
      hero.style.setProperty("--py", String((eased.y / innerHeight) * 2 - 1));
      const letters = [...hero.querySelectorAll<HTMLElement>(".letter")];
      const near = letters.map((l) => {
        const box = l.getBoundingClientRect();
        const distance = Math.hypot(eased.x - (box.left + box.width / 2), eased.y - (box.top + box.height / 2));
        return Math.max(0, 1 - distance / (box.height * 1.5)) ** 2;
      });
      letters.forEach((l, i) => l.style.setProperty("--near", near[i].toFixed(3)));
    }
    frame = Math.abs(at.x - eased.x) + Math.abs(at.y - eased.y) > 0.2 ? requestAnimationFrame(draw) : 0;
  };

  const release = () => {
    if (magnet) magnet.style.translate = "";
    magnet = null;
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (!cursor.dataset.on) Object.assign(eased, { x: e.clientX, y: e.clientY });
    cursor.dataset.on = "true";
    at.x = e.clientX;
    at.y = e.clientY;
    const target = e.target as Element;

    // The label belongs to the picture, so it never covers the words below it.
    const card = target.closest<HTMLElement>("[data-cursor]");
    const picture = card?.querySelector(".frame")?.getBoundingClientRect();
    const named = picture && e.clientY < picture.bottom ? card : null;
    if (named) label.textContent = named.dataset.cursor!;
    cursor.dataset.mode = named ? "label" : target.closest("a, button, summary") ? "link" : "";

    const pull = target.closest<HTMLElement>(".menu-button, .btn-primary");
    if (pull !== magnet) release();
    if (pull) {
      magnet = pull;
      const box = pull.getBoundingClientRect();
      const [x = 0, y = 0] = pull.style.translate.split(" ").map(parseFloat);
      pull.style.translate = `${(e.clientX - box.left - box.width / 2 + x) * 0.3}px ${(e.clientY - box.top - box.height / 2 + y) * 0.3}px`;
    }
    frame ||= requestAnimationFrame(draw);
  };
  const onLeave = () => {
    delete cursor.dataset.on;
    release();
  };

  addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    stopped = true;
    removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    cancelAnimationFrame(frame);
    glide?.destroy();
    glide = undefined;
  };
}
