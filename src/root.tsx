import { useEffect, useRef, type ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLoaderData, useLocation, useRouteError } from "react-router";
import interFont from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import headingFont from "@fontsource-variable/cormorant/files/cormorant-latin-wght-normal.woff2?url";
import italicFont from "@fontsource-variable/cormorant/files/cormorant-latin-wght-italic.woff2?url";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/cormorant/wght.css";
import "@fontsource-variable/cormorant/wght-italic.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./styles/app.css";
import { themeKey } from "./components/ThemeToggle";
import { site } from "./content/site";
import { Footer } from "./layouts/Footer";
import { Header } from "./layouts/Header";
import { NotFound } from "./pages/not-found";
import { getArticles } from "./utils/content";
import { observeReveals, settleScroll, startMotion } from "./utils/motion";

export function loader() {
  return { hasJournal: getArticles().length > 0, year: new Date().getFullYear() };
}

export const links = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
  { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
  ...[interFont, headingFont, italicFont].map((href) => ({
    rel: "preload", href, as: "font" as const, type: "font/woff2", crossOrigin: "anonymous" as const,
  })),
];

/** Runs before the first paint, so the saved theme never flashes and the opening plays once per visit. */
const themeScript = `try{var t=localStorage.getItem("${themeKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;if(sessionStorage.getItem("opened")||location.pathname!=="/")document.documentElement.dataset.opened="";sessionStorage.setItem("opened","1")}catch(e){}`;

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language} data-theme={site.defaultTheme} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f4f5f7" />
        <script data-keep="" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Shell({ children, hasJournal, year }: { children: ReactNode; hasJournal: boolean; year: number }) {
  const { pathname, search } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);

  // After an in-site navigation, move focus to the new page for keyboard and screen reader users.
  useEffect(() => {
    if (previous.current !== pathname) main.current?.focus({ preventScroll: true });
    previous.current = pathname;
  }, [pathname]);

  useEffect(startMotion, []);
  useEffect(settleScroll, [pathname]);
  // Waits for a quiet moment, so it never slows the page down while it starts.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 60));
    const id = idle(observeReveals, { timeout: 500 });
    return () => (window.cancelIdleCallback ?? clearTimeout)(id);
  }, [pathname, search]);
  // The opening belongs to the first page only.
  useEffect(() => {
    const timer = setTimeout(() => { document.documentElement.dataset.opened = ""; }, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <a href="#main" className="no-print sr-only z-50 bg-accent px-5 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Header hasJournal={hasJournal} />
      <main id="main" ref={main} tabIndex={-1}>{children}</main>
      <Footer hasJournal={hasJournal} year={year} />
      <div className="cursor no-print" aria-hidden="true"><span /></div>
    </>
  );
}

export default function App() {
  return <Shell {...useLoaderData<typeof loader>()}><Outlet /></Shell>;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <Shell hasJournal={false} year={new Date().getFullYear()}>
      {missing ? (
        <NotFound />
      ) : (
        <div className="wrap section">
          <h1 className="h1">This page didn't load</h1>
          <p className="lede mt-5">Refresh to try again, or go back to the <a href="/" className="link">homepage</a>.</p>
        </div>
      )}
    </Shell>
  );
}
