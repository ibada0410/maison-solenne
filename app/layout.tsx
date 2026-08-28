import type { Metadata } from "next";
import { site } from "@/content/site";
import { fontVariables } from "./fonts";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/providers/Cursor";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import "./globals.css";

export const metadata: Metadata = {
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SmoothScroll>
          <a href="#main" className="u-skip">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
        <CartDrawer />
        <Cursor />
      </body>
    </html>
  );
}
