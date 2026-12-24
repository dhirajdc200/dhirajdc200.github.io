import { profile } from "../content/profile";
import { site } from "../content/site";

interface PageInfo {
  title: string;
  description: string;
  /** With slashes at both ends, for example "/lab/". */
  path: string;
  /** Social image in /public/images/social, without extension. */
  image?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
  structuredData?: object;
}

/** Title, description, social cards and canonical link for one page. */
export function seo({ title, description, path, image = "default", type = "website", noindex, structuredData }: PageInfo) {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const url = site.url + path;
  const social = `${site.url}/images/social/${image}.png`;
  if (noindex) {
    return [{ title: fullTitle }, { name: "description", content: description }, { name: "robots", content: "noindex" }];
  }
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: site.language.replace("-", "_") },
    { property: "og:image", content: social },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: fullTitle },
    { name: "twitter:card", content: "summary_large_image" },
    ...(structuredData ? [{ "script:ld+json": structuredData as never }] : []),
  ];
}

export const personData = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: profile.name,
  jobTitle: profile.title,
  url: `${site.url}/`,
  image: `${site.url}/images/portrait-320.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "Ontario", addressCountry: "CA" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Georgian College" },
  knowsLanguage: profile.languages,
  sameAs: Object.values(profile.links),
};

export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    personData,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: site.language,
      author: { "@id": `${site.url}/#person` },
    },
  ],
};
