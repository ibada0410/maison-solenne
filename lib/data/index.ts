import "server-only";

/**
 * The data layer. Server components and route handlers import from here instead
 * of `@/content/*`. Reads fall back to the committed seed when Supabase env
 * vars are absent; writes throw NotConfiguredError.
 */

export * from "./products";
export * from "./collections";
export * from "./journal";
export * from "./site";
export * from "./images";
export * from "./messages";
export * from "./storage";
export { isSupabaseConfigured, isAdminConfigured } from "./config";
export { NotConfiguredError, isNotConfigured } from "./errors";
