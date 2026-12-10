import type {
  ElementDefinition,
  FocusSummary,
  NavigationItem,
  Task,
} from "./types";

export const STORAGE_KEYS = {
  tasks: "pentafocus.tasks.v1",
  notes: "pentafocus.notes.v1",
  summary: "pentafocus.summary.v1",
};

export const elements: ElementDefinition[] = [
  {
    id: "fire",
    name: "Fire",
    title: "Urgent & important",
    action: "Do first",
    description: "Move the needle now.",
    color: "#F39B78",
    icon: "fire",
  },
  {
    id: "water",
    name: "Water",
    title: "Important, not urgent",
    action: "Schedule",
    description: "Make room for what matters.",
    color: "#80BFE8",
    icon: "drop",
  },
  {
    id: "wind",
    name: "Wind",
    title: "Urgent, not important",
    action: "Delegate",
    description: "Let the right hands help.",
    color: "#C2A6EE",
    icon: "wind",
  },
  {
    id: "earth",
    name: "Earth",
    title: "Neither urgent nor important",
    action: "Eliminate",
    description: "Clear space for better work.",
    color: "#90C9A6",
    icon: "leaf",
  },
];

export const starterTasks: Task[] = [
  {
    id: "task-fire",
    title: "Reply to launch partner",
    element: "fire",
    done: false,
    orbit: false,
  },
  {
    id: "task-water",
    title: "Outline the Q2 roadmap",
    element: "water",
    done: false,
    orbit: false,
  },
  {
    id: "task-wind",
    title: "Share onboarding notes",
    element: "wind",
    done: false,
    orbit: false,
  },
  {
    id: "task-earth",
    title: "Archive old meeting docs",
    element: "earth",
    done: false,
    orbit: false,
  },
];

export const initialSummary: FocusSummary = {
  sessions: 0,
  focusMinutes: 0,
  streak: 0,
  weekMinutes: [0, 0, 0, 0, 0, 0, 0],
};

export const quotes = [
  "By your powers combined, focus becomes invincible.",
  "Small steps make the longest journeys.",
  "The secret of getting ahead is getting started.",
  "Give your attention to what deserves your energy.",
];

export const navigation: NavigationItem[] = [
  { id: "overview", label: "Overview", icon: "home" },
  { id: "workspace", label: "Workspace", icon: "grid" },
  { id: "analytics", label: "Analytics", icon: "chart" },
];

export function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export function formatFocusTime(minutes: number) {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours}h ${remainder}m` : `${hours}h`;
}
