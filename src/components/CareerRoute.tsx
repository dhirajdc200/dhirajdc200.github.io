import { journey, nextStop } from "../content/journey";

/** Career path drawn as a network route, changing colour where it crosses from Nepal to Canada. */
export function CareerRoute() {
  return (
    <ol className="route lg:grid lg:grid-cols-7">
      {journey.map((stop, i) => (
        <li key={stop.when} className="stop" data-place={stop.place}>
          <p className="when font-heading text-[2.5rem] leading-none" style={{ color: "var(--route)" }}>
            {stop.when}
            {stop.place !== journey[i - 1]?.place && <span className="ml-2 font-sans text-[0.9375rem]">{stop.place}</span>}
          </p>
          <h3 className="mt-4 text-[1.0625rem]">{stop.title}</h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{stop.detail}</p>
        </li>
      ))}
      <li className="stop" data-place="Canada" data-last>
        <p className="when font-heading text-[2.5rem] leading-none" style={{ color: "var(--route)" }}>{nextStop.when}</p>
        <h3 className="mt-4 text-[1.0625rem]">{nextStop.title}</h3>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{nextStop.detail}</p>
      </li>
    </ol>
  );
}
