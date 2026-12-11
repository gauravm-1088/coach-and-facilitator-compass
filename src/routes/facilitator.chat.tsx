import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth";
import {
  chatContacts,
  createChatMessage,
  facilitatorHead,
  readChatMessages,
  seedChatMessages,
  type ChatMessage,
} from "@/lib/facilitator-portal-data";

export const Route = createFileRoute("/facilitator/chat")({
  head: () =>
    facilitatorHead("Messages", "Sample facilitator-to-facilitator messages for session coordination."),
  component: FacilitatorMessagesPage,
});

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

function FacilitatorMessagesPage() {
  const { user } = useAuth();
  const email = user?.email?.trim().toLowerCase() ?? "";
  const storageKey = `pp.facilitator.chat.v1.${email || "none"}`;

  const [selectedId, setSelectedId] = useState<string>(chatContacts[0].id);
  const [savedMessages, setSavedMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSavedMessages(email ? readChatMessages(localStorage.getItem(storageKey), email) : []);
  }, [email, storageKey]);

  const allMessages = useMemo(
    () =>
      [...seedChatMessages, ...savedMessages].sort((a, b) => a.sentAt.localeCompare(b.sentAt)),
    [savedMessages],
  );

  const selectedContact =
    chatContacts.find((c) => c.id === selectedId) ?? chatContacts[0];

  const threadMessages = useMemo(
    () => allMessages.filter((m) => m.threadId === selectedContact.id),
    [allMessages, selectedContact.id],
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [threadMessages.length, selectedContact.id]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!user || !email) return;
    try {
      const msg = createChatMessage(
        selectedContact.id,
        draft,
        { email, name: user.name },
        `CHAT-${crypto.randomUUID()}`,
        new Date().toISOString(),
      );
      const next = [...savedMessages, msg];
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSavedMessages(next);
      setDraft("");
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    }
  };

  return (
    <>
      <PageHeader
        title="Messages"
        description="Coordinate sessions and share facilitation notes with other facilitators."
        actions={<SampleDataBadge />}
      />

      <Card className="grid md:grid-cols-[260px_1fr] min-h-[520px] overflow-hidden">
        <aside className="border-b md:border-b-0 md:border-r border-border bg-muted/20 flex flex-col">
          <div className="px-4 py-3 border-b border-border text-sm font-semibold">
            Facilitators
          </div>
          <div className="divide-y divide-border overflow-y-auto flex-1">
            {chatContacts.map((contact) => {
              const lastMsg = [...allMessages]
                .reverse()
                .find((m) => m.threadId === contact.id);
              const active = contact.id === selectedContact.id;
              return (
                <button
                  key={contact.id}
                  type="button"
                  onClick={() => setSelectedId(contact.id)}
                  className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                    active ? "bg-accent" : "hover:bg-accent/50"
                  }`}
                >
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="bg-facilitator/15 text-facilitator text-xs font-semibold">
                      {initialsOf(contact.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{contact.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{contact.role}</div>
                    {lastMsg && (
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {lastMsg.senderEmail === email ? "You: " : ""}
                        {lastMsg.body}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex flex-col min-h-[400px]">
          <div className="px-5 py-3.5 border-b border-border flex items-center gap-3 bg-card">
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className="bg-facilitator/15 text-facilitator text-xs font-semibold">
                {initialsOf(selectedContact.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{selectedContact.name}</div>
              <div className="text-xs text-muted-foreground truncate">
                {selectedContact.role} · {selectedContact.email}
              </div>
            </div>
          </div>

          <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[380px] bg-background/50">
            {threadMessages.map((msg) => {
              const fromMe = msg.senderEmail === email;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${fromMe ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-2 mb-1 px-1">
                    <span className="text-xs font-medium">{fromMe ? "You" : msg.senderName}</span>
                    <span className="text-[11px] text-muted-foreground">
                      {msg.sentAt.slice(0, 10)} {msg.sentAt.slice(11, 16)}
                    </span>
                  </div>
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-lg px-3.5 py-2.5 text-sm ${
                      fromMe
                        ? "bg-facilitator text-facilitator-foreground"
                        : "bg-muted text-foreground border border-border"
                    }`}
                  >
                    {msg.body}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-border bg-card space-y-2">
            {error && (
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            )}
            <div className="flex items-center gap-2">
              <Input
                aria-label={`Message ${selectedContact.name}`}
                placeholder={`Message ${selectedContact.name}…`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="sm" disabled={!draft.trim()}>
                <Send className="h-4 w-4 mr-1.5" /> Send
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </>
  );
}
