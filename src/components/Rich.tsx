import type { CSSProperties } from "react";

/**
 * Shows *words between asterisks* in italics. Each word sits in its own mask,
 * so headings can rise into place word by word.
 */
export function Rich({ text }: { text: string }) {
  let count = 0;
  const total = text.split(/\s+/).length;
  return (
    <>
      {text.split("*").map((part, i) => {
        const words = part.split(/(\s+)/).map((word, j) =>
          word.trim() ? <span key={j} className="w" style={{ "--i": count++, "--n": total } as CSSProperties}><span>{word}</span></span> : word,
        );
        return i % 2 ? <em key={i}>{words}</em> : words;
      })}
    </>
  );
}
