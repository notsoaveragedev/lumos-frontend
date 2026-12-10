import { useEffect, useRef, useState } from "react";
import { LuMessagesSquare } from "react-icons/lu";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import { cannedReplies, chats as initialChats, initialMessages, type Chat, type Message } from "./data";

const now = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

const Inbox = () => {
  const [chats, setChats] = useState(initialChats);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedId, setSelectedId] = useState<string | null>(() => (isDesktop() ? initialChats[0].id : null));
  const selectedRef = useRef(selectedId);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  const patchChat = (id: string, patch: (c: Chat) => Partial<Chat>) =>
    setChats((list) => list.map((c) => (c.id === id ? { ...c, ...patch(c) } : c)));

  const addMessage = (id: string, msg: Omit<Message, "id" | "time">) =>
    setMessages((all) => ({ ...all, [id]: [...(all[id] ?? []), { ...msg, id: crypto.randomUUID(), time: now() }] }));

  // A reply arrives: stop typing, and count it as unread if that chat isn't open.
  const receive = (id: string, text: string, author?: string) => {
    addMessage(id, { from: "them", text, author });
    patchChat(id, (c) => ({ typing: false, unread: selectedRef.current === id ? 0 : (c.unread ?? 0) + 1 }));
  };

  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  // Bagas is already typing when the page opens.
  useEffect(() => {
    const list = timers.current;
    later(2600, () => receive("bagas", "Maybe after the 5pm lesson?"));
    return () => list.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (id: string) => {
    setSelectedId(id);
    patchChat(id, () => ({ unread: 0 }));
  };

  const send = (text: string) => {
    if (!selectedId) return;
    const id = selectedId;
    const isGroup = chats.find((c) => c.id === id)!.avatars.length > 1;
    const reply = cannedReplies[Math.floor(Math.random() * cannedReplies.length)];

    addMessage(id, { from: "me", text });
    later(700, () => patchChat(id, () => ({ typing: true })));
    later(2300, () => receive(id, reply, isGroup ? "Priya" : undefined));
  };

  const active = chats.find((c) => c.id === selectedId);

  return (
    <div className="flex h-full overflow-hidden">
      <ChatList
        chats={chats}
        messages={messages}
        selectedId={selectedId}
        onSelect={select}
        className={`w-full md:w-[340px] md:shrink-0 ${active ? "hidden md:flex" : "flex"}`}
      />

      {active ? (
        <ChatWindow
          key={active.id}
          chat={active}
          messages={messages[active.id] ?? []}
          typing={!!active.typing}
          onSend={send}
          onBack={() => setSelectedId(null)}
        />
      ) : (
        <div className="hidden flex-1 flex-col items-center justify-center bg-bg-grey p-8 text-center md:flex">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-2xl text-primary">
            <LuMessagesSquare />
          </span>
          <h3 className="mt-4 text-base font-semibold text-text-primary">Pick a conversation</h3>
          <p className="mt-1 max-w-xs text-sm text-text-muted">Chat with friends, mentors and your study groups.</p>
        </div>
      )}
    </div>
  );
};

export default Inbox;
