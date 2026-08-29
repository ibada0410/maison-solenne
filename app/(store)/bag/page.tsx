import type { Metadata } from "next";
import { BagView } from "@/components/cart/BagView";

export const metadata: Metadata = {
  title: "The bag",
  description: "Your selected pieces.",
};

export default function BagPage() {
  return (
    <div className="u-container u-page">
      <BagView />
    </div>
  );
}
