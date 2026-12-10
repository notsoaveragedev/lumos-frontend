import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowLeft, LuPlay, LuSendHorizontal } from "react-icons/lu";
import ChatAvatar from "./ChatAvatar";
import { groupMembers, type Chat, type Message } from "../data";

interface ChatWindowProps {
  chat: Chat;
  messages: Message[];
  typing: boolean;
  onSend: (text: string) => void;
  onBack: () => void;
}

const headerButton =
  "flex h-9 w-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-bg-grey hover:text-primary";

const TypingDots = () => (
  <span className="flex gap-1 px-1 py-1">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="h-1.5 w-1.5 rounded-full bg-text-muted"
        animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
      />
    ))}
  </span>
);

const LessonCard = ({ lesson }: { lesson: NonNullable<Message["lesson"]> }) => (
  <Link
    to={lesson.path}
    className="mt-2 flex items-center gap-3 rounded-xl bg-bg-grey p-2.5 pr-4 ring-1 ring-lightborder transition hover:ring-primary/40"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
      <LuPlay className="ml-0.5" />
    </span>
    <span>
      <span className="block text-sm font-semibold text-text-primary">{lesson.title}</span>
      <span className="block text-[11px] text-text-muted">{lesson.detail}</span>
    </span>
  </Link>
);

const ChatWindow = ({ chat, messages, typing, onSend, onBack }: ChatWindowProps) => {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isGroup = chat.avatars.length > 1;

  // Keep the newest message in view.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing]);

  const send = () => {
    if (!draft.trim()) return;
    onSend(draft.trim());
    setDraft("");
  };

  const lastMine = messages.map((m) => m.from).lastIndexOf("me");
  const firstTime = messages[0]?.time ?? "";
  const dayLabel = /AM|PM/.test(firstTime) ? "Today" : firstTime;

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-bg-grey">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-lightborder bg-white px-4 sm:px-6">
        <button type="button" aria-label="Back to conversations" onClick={onBack} className={`${headerButton} md:hidden`}>
          <LuArrowLeft />
        </button>
        <ChatAvatar chat={chat} size={38} />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 truncate text-sm font-semibold text-text-primary">
            {chat.name}
            {chat.role && (
              <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[10px] font-semibold text-primary">{chat.role}</span>
            )}
          </p>
          <p className={`text-[11px] ${typing ? "font-medium text-primary" : "text-text-muted"}`}>
            {typing ? "typing…" : chat.status}
          </p>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-[radial-gradient(#e4e5f5_1px,transparent_1px)] px-4 py-6 [background-size:20px_20px] sm:px-8"
      >
        <p className="mx-auto mb-6 w-fit rounded-full bg-white px-3 py-1 text-[11px] font-medium text-text-muted ring-1 ring-lightborder">
          {dayLabel}
        </p>

        <div className="mx-auto flex max-w-3xl flex-col">
          {messages.map((msg, i) => {
            const mine = msg.from === "me";
            const next = messages[i + 1];
            const prev = messages[i - 1];
            const endOfGroup = !next || next.from !== msg.from || next.author !== msg.author;
            const startOfGroup = !prev || prev.from !== msg.from || prev.author !== msg.author;

            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"} ${endOfGroup ? "mb-4" : "mb-1"}`}
              >
                {!mine && (
                  <span className="w-7 shrink-0">
                    {endOfGroup && (
                      <img src={(msg.author && groupMembers[msg.author]) || chat.avatars[0]} alt="" className="h-7 w-7 rounded-full object-cover" />
                    )}
                  </span>
                )}
                <div className={`flex max-w-[78%] flex-col sm:max-w-[65%] ${mine ? "items-end" : "items-start"}`}>
                  {isGroup && !mine && startOfGroup && (
                    <span className="mb-1 ml-1 text-[11px] font-medium text-text-secondary">{msg.author}</span>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      mine
                        ? `bg-primary text-white ${endOfGroup ? "rounded-br-md" : ""}`
                        : `bg-white text-text-primary ring-1 ring-lightborder ${endOfGroup ? "rounded-bl-md" : ""}`
                    }`}
                  >
                    <p className="break-words">{msg.text}</p>
                    {msg.lesson && <LessonCard lesson={msg.lesson} />}
                  </div>
                  {endOfGroup && (
                    <span className="mt-1 px-1 text-[10px] text-text-muted">
                      {msg.time}
                      {mine && i === lastMine && " · Seen"}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}

          <AnimatePresence>
            {typing && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 flex items-end gap-2"
              >
                <img src={chat.avatars[0]} alt="" className="h-7 w-7 rounded-full object-cover" />
                <div className="rounded-2xl rounded-bl-md bg-white px-3 py-2.5 ring-1 ring-lightborder">
                  <TypingDots />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="shrink-0 border-t border-lightborder bg-white p-3 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl bg-bg-grey p-1.5 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-primary/40">
          <textarea
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder={isGroup ? "Message the group" : `Message ${chat.name.split(" ")[0]}`}
            className="max-h-32 min-h-9 flex-1 resize-none bg-transparent px-2.5 py-2 text-sm text-text-primary outline-none [field-sizing:content] placeholder:text-text-muted"
          />
          <button
            type="button"
            aria-label="Send"
            onClick={send}
            disabled={!draft.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_18px_-10px_rgba(107,102,222,.9)] transition hover:bg-primary-hover active:scale-95 disabled:bg-border disabled:shadow-none"
          >
            <LuSendHorizontal size={16} />
          </button>
        </div>
        <p className="mx-auto mt-1.5 hidden max-w-3xl px-2 text-[10px] text-text-muted sm:block">
          Enter to send, Shift + Enter for a new line
        </p>
      </div>
    </section>
  );
};

export default ChatWindow;
