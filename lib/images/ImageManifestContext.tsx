"use client";

import { createContext, useContext } from "react";
import type { ImageManifest } from "@/content/types";

const ImageManifestContext = createContext<ImageManifest | null>(null);

export function ImageManifestProvider({
  value,
  children,
}: {
  value: ImageManifest;
  children: React.ReactNode;
}) {
  return <ImageManifestContext.Provider value={value}>{children}</ImageManifestContext.Provider>;
}

/** null until a provider is mounted; callers fall back to the seed manifest. */
export function useImageManifest(): ImageManifest | null {
  return useContext(ImageManifestContext);
}
