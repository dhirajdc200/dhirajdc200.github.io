import { Gallery } from "../components/Gallery";
import { PageHeader } from "../components/PageHeader";
import { Video } from "../components/Video";
import { gallery, interests, videos } from "../content/beyond";
import { seo } from "../utils/seo";

export const meta = () =>
  seo({
    title: "Beyond technology",
    description: "Dhiraj DC's interests outside IT support: drone videography, Blender and 3D animation, video production, and following practical AI.",
    path: "/beyond/",
  });

export default function Beyond() {
  return (
    <>
      <PageHeader title="Beyond *technology*" intro="Things I make and follow because I enjoy them. They sit apart from my professional skills, though the curiosity is the same." />
      {(gallery.length > 0 || videos.length > 0) && (
        <section className="wrap section space-y-12 !pb-0" aria-label="My creative work">
          {gallery.length > 0 && <Gallery images={gallery} />}
          {videos.map((v) => <Video key={v.src} {...v} />)}
        </section>
      )}
      <div className="wrap pb-32">
        {interests.map((group) => (
          <section key={group.heading} className="tile grid gap-x-14 gap-y-6 lg:grid-cols-[18rem_1fr]">
            <h2 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">{group.heading}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.title} className="grid gap-x-10 gap-y-1.5 border-b border-line py-6 first:pt-0 last:border-0 sm:grid-cols-2">
                  <h3 className="font-heading text-[2rem] leading-none font-normal">{item.title}</h3>
                  <p className="text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
