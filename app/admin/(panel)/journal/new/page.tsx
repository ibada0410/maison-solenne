import { getImageManifest, isSupabaseConfigured } from "@/lib/data";
import type { JournalEntry } from "@/content/types";
import { JournalForm } from "@/components/admin/JournalForm";

export const dynamic = "force-dynamic";

export default async function NewJournal() {
  const manifest = await getImageManifest();
  const blank: JournalEntry = {
    slug: "",
    title: "",
    dek: "",
    category: "Craft",
    date: new Date().toISOString().slice(0, 10),
    readingMinutes: 4,
    heroSlot: "journal..hero",
    body: [{ type: "p", text: "" }],
  };
  return (
    <JournalForm initial={blank} manifest={manifest} mode="create" canEdit={isSupabaseConfigured()} />
  );
}
