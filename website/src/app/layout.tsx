import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/inter-tight/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "../styles.css";
import { Header, Footer, ScrollManager } from "../App";

export const metadata: Metadata = {
  metadataBase: new URL("https://prats-skills-atlas.vercel.app"),
  title: {
    default: "Prats Skill Atlas — A personal collection, shared.",
    template: "%s — Prats Skill Atlas",
  },
  description:
    "Explore 558 agent skills from Prats’ personal toolkit. Browse by task, folder, or runtime, and read the full guides for Claude, Codex, and shared agents.",
  openGraph: {
    title: "Prats Skill Atlas",
    description:
      "A personal collection of 558 agent skills, shared for your next idea.",
    type: "website",
  },
};
export const viewport: Viewport = { themeColor: "#f3f6ff" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollManager />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
