import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";

const APP_NAME = "Round Table — Multi-Voice Planning & AI Room | Pathway Devs";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content: "Round Table is an open multi-voice workspace by Pathway Devs. Talk through ideas, plan a project from start to finish, or both — free on the web.",
      },
      { name: "theme-color", content: "#0c0c0a" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Round Table — Pathway Devs" },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: "An open multi-voice workspace to talk, plan a project through to the end, or both." },
      { property: "og:url", content: "https://a.pathwaydevs.me/" },
      { property: "og:image", content: "https://a.pathwaydevs.me/og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: "https://a.pathwaydevs.me/" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Round Table\",\"url\":\"https://a.pathwaydevs.me/\",\"applicationCategory\":\"ProductivityApplication\",\"operatingSystem\":\"Web, Android\",\"description\":\"An open multi-voice workspace to talk, plan a project through to the end, or both.\",\"publisher\":{\"@type\":\"Organization\",\"name\":\"Pathway Devs\",\"url\":\"https://pathwaydevs.tech/\",\"email\":\"support@pathwaydevs.org\"}}" }} />
      </head>
      <body className="overflow-x-hidden bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <QueryProvider>
            <Outlet />
          </QueryProvider>
        </AuthProvider>
        <Toaster
          theme="dark"
          toastOptions={{
            className: "!bg-elevated !text-fg !border-border",
          }}
        />
        <AnalyticsConsent />
        <Scripts />
      </body>
    </html>
  ),
});
