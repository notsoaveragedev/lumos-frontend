import type { Task } from "./types";
import { inDays } from "./utils";

export const mockTasks: Task[] = [
  { id: "1", name: "Finish chapter 3 quiz", description: "Typography and hierarchy, 12 questions", status: "todo", priority: "high", dateCreated: inDays(-3), dueDate: inDays(0), course: "UI Design Fundamentals", subtasks: { done: 2, total: 5 } },
  { id: "2", name: "Data preprocessing lab", description: "Clean the housing dataset and write up findings", status: "todo", priority: "high", dateCreated: inDays(-6), dueDate: inDays(-2), course: "Machine Learning Intro" },
  { id: "3", name: "Read: React Server Components", description: "Notes for Thursday's group call", status: "todo", priority: "medium", dateCreated: inDays(-1), dueDate: inDays(3), course: "Advanced React Patterns" },
  { id: "4", name: "Review flashcards", description: "Twenty cards, ten minutes", status: "todo", priority: "low", dateCreated: inDays(-1), dueDate: inDays(4) },
  { id: "5", name: "Prep for group critique", description: "Bring two wireframes and one question", status: "todo", priority: "low", dateCreated: inDays(0), dueDate: inDays(5) },
  { id: "6", name: "Build the portfolio grid", description: "Practice CSS Grid from lesson 4", status: "in_progress", priority: "high", dateCreated: inDays(-4), dueDate: inDays(0), course: "UI Design Fundamentals", subtasks: { done: 3, total: 4 } },
  { id: "7", name: "Colour palette exercise", description: "Three palettes with contrast checks", status: "in_progress", priority: "medium", dateCreated: inDays(-2), dueDate: inDays(1), course: "UI Design Fundamentals", subtasks: { done: 1, total: 3 } },
  { id: "8", name: "Set up Express server", description: "Routes, middleware and a health check", status: "in_progress", priority: "medium", dateCreated: inDays(-3), dueDate: inDays(2), course: "Node.js Masterclass", subtasks: { done: 2, total: 6 } },
  { id: "9", name: "Submit wireframes", description: "Landing page, mobile and desktop", status: "done", priority: "high", dateCreated: inDays(-8), dueDate: inDays(-3), course: "UI Design Fundamentals" },
  { id: "10", name: "Watch: Intro to Node streams", description: "Chapter 1 of the masterclass", status: "done", priority: "medium", dateCreated: inDays(-5), dueDate: inDays(-1), course: "Node.js Masterclass" },
  { id: "11", name: "Bar chart with D3", description: "Animated axis and tooltips", status: "done", priority: "medium", dateCreated: inDays(-6), dueDate: inDays(-1), course: "Data Visualization" },
  { id: "12", name: "Load balancer notes", description: "Summary of lesson 12", status: "done", priority: "low", dateCreated: inDays(-7), dueDate: inDays(-4), course: "Cloud Computing Basics" },
];
