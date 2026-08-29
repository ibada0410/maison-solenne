import { getMessages, isSupabaseConfigured } from "@/lib/data";
import { MessagesInbox } from "@/components/admin/MessagesInbox";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const connected = isSupabaseConfigured();
  const messages = connected ? await getMessages().catch(() => []) : [];
  return (
    <>
      <h1 className="admin-h1" style={{ fontSize: "1.5rem" }}>
        Messages
      </h1>
      <p className="admin-lede">
        Appointment requests and newsletter sign-ups from the site.
      </p>
      {!connected ? (
        <p className="admin-msg" data-kind="error">
          Connect Supabase to collect and read messages.
        </p>
      ) : (
        <MessagesInbox initial={messages} />
      )}
    </>
  );
}
