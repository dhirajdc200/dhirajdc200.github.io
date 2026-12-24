import { CircleCheck, CircleDashed, CircleDotDashed } from "lucide-react";

const icons = { Completed: CircleCheck, Ongoing: CircleDotDashed, "In progress": CircleDotDashed, Planned: CircleDashed };
const colors = { Completed: "text-accent", Ongoing: "text-signal", "In progress": "text-signal", Planned: "text-muted" };

/** Status as icon, colour and words, so it never depends on colour alone. */
export function StatusLabel({ status }: { status: keyof typeof icons }) {
  const Icon = icons[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[0.9375rem] font-medium ${colors[status]}`}>
      <Icon size={17} aria-hidden="true" />
      {status}
    </span>
  );
}
