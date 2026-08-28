import { Hero } from "@/components/home/Hero";
import { SignatureIntro } from "@/components/home/SignatureIntro";
import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { ProductRail } from "@/components/home/ProductRail";
import { CraftFilm } from "@/components/home/CraftFilm";
import { FeaturedPieces } from "@/components/home/FeaturedPieces";
import { BrandStory } from "@/components/home/BrandStory";
import { Campaign } from "@/components/home/Campaign";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureIntro />
      <CollectionShowcase />
      <ProductRail />
      <CraftFilm />
      <FeaturedPieces />
      <BrandStory />
      <Campaign />
      <FinalCTA />
    </>
  );
}
