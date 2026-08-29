import { getImageManifest, getSiteConfig } from "@/lib/data";
import { ImageManifestProvider } from "@/lib/images/ImageManifestContext";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

/**
 * Storefront shell. Rendered per request so admin-panel edits (content, nav,
 * imagery) show without a rebuild. See README for switching to ISR later.
 */
export const dynamic = "force-dynamic";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [{ site, nav, footer }, manifest] = await Promise.all([
    getSiteConfig(),
    getImageManifest(),
  ]);

  return (
    <ImageManifestProvider value={manifest}>
      <SmoothScroll>
        <a href="#main" className="u-skip">
          Skip to content
        </a>
        <Header site={site} nav={nav} />
        <main id="main">{children}</main>
        <Footer site={site} footer={footer} />
      </SmoothScroll>
      <CartDrawer />
    </ImageManifestProvider>
  );
}
