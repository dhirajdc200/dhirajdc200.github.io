import { Rich } from "../components/Rich";
import { Link } from "react-router";
import { seo } from "../utils/seo";

export const meta = () => seo({ title: "Page not found", description: "This page doesn't exist.", path: "/404/", noindex: true });

export function NotFound() {
  return (
    <div className="wrap section">
      <svg viewBox="0 0 420 90" className="mb-12 w-full max-w-md" aria-hidden="true" fill="none" strokeWidth="4">
        <circle cx="20" cy="45" r="13" stroke="var(--accent)" />
        <path d="M35 45 H190" stroke="var(--accent)" />
        <path d="M205 30 l30 30 M235 30 l-30 30" stroke="var(--signal)" strokeLinecap="round" />
        <path d="M250 45 H383" stroke="var(--line)" strokeDasharray="8 10" />
        <circle cx="400" cy="45" r="13" stroke="var(--line)" strokeDasharray="6 6" />
      </svg>
      <h1 className="h1 words-in"><Rich text="There's no route *to this page*" /></h1>
      <p className="lede mt-5">Error 404. The address may have changed, or it may have a typo. These pages do exist:</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link to="/" className="btn btn-primary">Homepage</Link>
        <Link to="/projects/" className="btn">Projects</Link>
        <Link to="/contact/" className="btn">Contact</Link>
      </div>
    </div>
  );
}

export default NotFound;
