import { Link } from "react-router";
import { profile } from "../content/profile";
import { Rich } from "./Rich";

export function ContactBand() {
  return (
    <section className="flex min-h-[88svh] items-center bg-tint" aria-labelledby="contact-band">
      <div className="wrap py-24 text-center">
        <h2 id="contact-band" className="h1"><Rich text="Hiring for a *support team?*" /></h2>
        <p className="mx-auto mt-8 max-w-xl text-lg">
          I'm looking for an IT support, help desk or desktop support role, in Toronto or anywhere in Canada. I'd like to hear about the problems your team solves.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-9 gap-y-4">
          {profile.email && <a href={`mailto:${profile.email}`} className="btn btn-primary">Email me</a>}
          <a href={profile.links.linkedin} className="btn">LinkedIn</a>
          <Link to="/contact/" viewTransition className="btn">All contact options</Link>
        </div>
      </div>
    </section>
  );
}
