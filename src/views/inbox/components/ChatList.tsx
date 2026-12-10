import { useState } from "react";
import { motion } from "framer-motion";
import { LuSearch } from "react-icons/lu";
import ChatAvatar from "./ChatAvatar";
import type { Chat, Message } from "../data";

interface ChatListProps {
  chats: Chat[];
  messages: Record<string, Message[]>;
  selectedId: string | null;
  onSelect: (id: string) => void;
  className?: string;
}

const FILTERS = ["All", "Unread", "Groups"] as const;
type Filter = (typeof FILTERS)[number];

const matchesFilter = (chat: Chat, filter: Filter) => {
  if (filter === "Unread") return !!chat.unread;
  if (filter === "Groups") return chat.avatars.length > 1;
  return true;
};

const ChatList = ({ chats, messages, selectedId, onSelect, className = "" }: ChatListProps) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const visible = chats.filter(
    (c) => matchesFilter(c, filter) && c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <aside className={`flex-col border-r border-lightborder bg-white ${className}`}>
      <div className="px-5 pb-3 pt-5">
        <h2 className="text-lg font-semibold tracking-[-0.01em] text-text-primary">Messages</h2>

        <label className="mt-4 flex h-10 items-center gap-2.5 rounded-xl bg-bg-grey px-3 text-sm ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-primary/40">
          <LuSearch className="text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations"
            className="flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-muted"
          />
        </label>

        <div className="mt-3 flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f ? "text-primary" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === f && (
                <motion.span layoutId="chat-filter" className="absolute inset-0 rounded-lg bg-primary-light" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {visible.length === 0 && <p className="px-3 py-10 text-center text-xs text-text-muted">No conversations found.</p>}

        {visible.map((chat) => {
          const last = messages[chat.id]?.at(-1);
          const selected = chat.id === selectedId;
          return (
            <button
              key={chat.id}
              type="button"
              onClick={() => onSelect(chat.id)}
              className={`relative mb-0.5 flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${
                selected ? "bg-primary-light" : "hover:bg-bg-grey"
              }`}
            >
              <ChatAvatar chat={chat} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-text-primary">{chat.name}</span>
                  <span className="shrink-0 text-[11px] text-text-muted">{last?.time}</span>
                </span>
                <span className="mt-0.5 flex items-center gap-2">
                  {chat.typing ? (
                    <span className="flex-1 truncate text-xs font-medium text-primary">typing…</span>
                  ) : (
                    <span className={`flex-1 truncate text-xs ${chat.unread ? "font-medium text-text-primary" : "text-text-secondary"}`}>
                      {last?.from === "me" ? "You: " : last?.author ? `${last.author}: ` : ""}
                      {last?.text}
                    </span>
                  )}
                  {chat.unread ? (
                    <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
                      {chat.unread}
                    </span>
                  ) : null}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default ChatList;
