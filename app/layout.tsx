import type { Metadata } from "next";
import { getSiteMeta } from "@/lib/data";
import { fontVariables } from "./fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteMeta();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.legalName} — ${site.tagline}`,
      template: `%s — ${site.legalName}`,
    },
    description: site.description,
    openGraph: {
      title: site.legalName,
      description: site.description,
      type: "website",
      locale: site.locale,
      siteName: site.legalName,
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
