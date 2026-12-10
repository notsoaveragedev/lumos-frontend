import m1 from "../../assets/images/avatars/m1.jpg";
import m2 from "../../assets/images/avatars/m2.jpg";
import m3 from "../../assets/images/avatars/m3.jpg";
import f1 from "../../assets/images/avatars/f1.jpg";
import f2 from "../../assets/images/avatars/f2.jpg";
import f4 from "../../assets/images/avatars/f4.jpg";

export interface Chat {
  id: string;
  name: string;
  avatars: string[];
  status: string;
  online?: boolean;
  role?: string;
  unread?: number;
  typing?: boolean;
}

export interface Message {
  id: string;
  from: "me" | "them";
  /** Shown in group chats. */
  author?: string;
  text: string;
  time: string;
  lesson?: { title: string; detail: string; path: string };
}

export const chats: Chat[] = [
  { id: "bagas", name: "Bagas Mahpie", avatars: [m1], status: "Online", online: true, unread: 2, typing: true },
  { id: "group", name: "UI Design study group", avatars: [f2, m3, f1], status: "5 members, 2 online", unread: 1 },
  { id: "sarah", name: "Sarah Johnson", avatars: [f4], status: "Active 20 min ago", role: "Mentor" },
  { id: "dandy", name: "Sir Dandy", avatars: [f1], status: "Online", online: true },
  { id: "jhon", name: "Jhon Tosan", avatars: [m2], status: "Active yesterday" },
];

export const initialMessages: Record<string, Message[]> = {
  bagas: [
    { id: "b1", from: "them", text: "Did you finish the wireframes task?", time: "10:02 AM" },
    { id: "b2", from: "me", text: "Yes, submitted it last night. The grid lesson really helped.", time: "10:05 AM" },
    { id: "b3", from: "them", text: "Nice. I'm stuck on the colour palette one.", time: "10:28 AM" },
    { id: "b4", from: "them", text: "Can we go through it together later?", time: "10:30 AM" },
  ],
  group: [
    { id: "g1", from: "them", author: "Priya", text: "Reminder: critique session on Friday at 6pm.", time: "9:10 AM" },
    { id: "g2", from: "them", author: "Alex", text: "I'll bring my landing page draft.", time: "9:14 AM" },
    { id: "g3", from: "me", text: "Count me in. I'll share my wireframes.", time: "9:20 AM" },
    { id: "g4", from: "them", author: "Priya", text: "Perfect, see you all there.", time: "9:31 AM" },
  ],
  sarah: [
    { id: "s1", from: "me", text: "Hi Sarah, any tips for spacing in dense dashboards?", time: "Yesterday" },
    {
      id: "s2",
      from: "them",
      text: "Great question. This lesson covers exactly that, start at the 4 minute mark.",
      time: "Yesterday",
      lesson: { title: "Grids, spacing and rhythm", detail: "UI Design Fundamentals · Lesson 2", path: "/lesson/watch/1-2" },
    },
    { id: "s3", from: "me", text: "Thank you, watching it now.", time: "Yesterday" },
  ],
  dandy: [
    { id: "d1", from: "them", text: "Thanks for your help yesterday!", time: "Yesterday" },
  ],
  jhon: [
    { id: "j1", from: "them", text: "Let me know when you're free to pair on the Node.js project.", time: "Mon" },
  ],
};

// Avatars for people who post in group chats.
export const groupMembers: Record<string, string> = { Priya: f2, Alex: m3 };

export const cannedReplies = [
  "Sounds good to me.",
  "Haha, fair point.",
  "Let me check and get back to you.",
  "Perfect, thanks!",
  "On it.",
];
