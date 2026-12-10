import type { Chat } from "../data";

// A single avatar with an online dot, or a stacked pair for group chats.
const ChatAvatar = ({ chat, size = 44 }: { chat: Chat; size?: number }) => {
  if (chat.avatars.length > 1) {
    const small = Math.round(size * 0.72);
    return (
      <span className="relative block shrink-0" style={{ width: size, height: size }}>
        <img src={chat.avatars[0]} alt="" className="absolute left-0 top-0 rounded-full object-cover" style={{ width: small, height: small }} />
        <img
          src={chat.avatars[1]}
          alt=""
          className="absolute bottom-0 right-0 rounded-full object-cover ring-2 ring-white"
          style={{ width: small, height: small }}
        />
      </span>
    );
  }

  return (
    <span className="relative block shrink-0" style={{ width: size, height: size }}>
      <img src={chat.avatars[0]} alt="" className="h-full w-full rounded-full object-cover" />
      {chat.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-success ring-2 ring-white" />}
    </span>
  );
};

export default ChatAvatar;
