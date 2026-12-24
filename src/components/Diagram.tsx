interface Props {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/** An SVG from public/diagrams. They stay dark in both themes, like a technical plate. */
export function Diagram({ name, alt, className = "", priority }: Props) {
  return (
    <img
      src={`/diagrams/${name}.svg`}
      alt={alt}
      width={800}
      height={450}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`block h-auto w-full ${className}`}
    />
  );
}
