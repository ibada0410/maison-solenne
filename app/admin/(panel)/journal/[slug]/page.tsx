import { notFound } from "next/navigation";
import { getImageManifest, getJournalEntry, isSupabaseConfigured } from "@/lib/data";
import { JournalForm } from "@/components/admin/JournalForm";

export const dynamic = "force-dynamic";

export default async function EditJournal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [entry, manifest] = await Promise.all([getJournalEntry(slug), getImageManifest()]);
  if (!entry) notFound();
  return (
    <JournalForm initial={entry} manifest={manifest} mode="edit" canEdit={isSupabaseConfigured()} />
  );
}
