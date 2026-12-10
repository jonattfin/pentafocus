import type { FormEventHandler } from "react";
import type { IconName } from "./icons";

export type ElementId = "fire" | "water" | "wind" | "earth";
export type ViewId = "overview" | "workspace" | "analytics";

export type Task = {
  id: string;
  title: string;
  element: ElementId;
  done: boolean;
  orbit: boolean;
};

export type FocusSummary = {
  sessions: number;
  focusMinutes: number;
  streak: number;
  weekMinutes: number[];
};

export type ElementDefinition = {
  id: ElementId;
  name: string;
  title: string;
  action: string;
  description: string;
  color: string;
  icon: IconName;
};

export type NavigationItem = {
  id: ViewId;
  label: string;
  icon: IconName;
};

export type TimerProps = {
  activeTask?: Task;
  isRunning: boolean;
  minutes: number;
  onResetTimer: () => void;
  onSelectDuration: (minutes: number) => void;
  onToggleTimer: () => void;
  progress: number;
  timeLeft: number;
  compact?: boolean;
};

export type MatrixProps = {
  onAddTask: FormEventHandler<HTMLFormElement>;
  onDeleteTask: (taskId: string) => void;
  onTaskDraftChange: (draft: string) => void;
  onTaskElementChange: (element: ElementId) => void;
  onToggleComplete: (task: Task) => void;
  onToggleOrbit: (task: Task) => void;
  taskDraft: string;
  taskElement: ElementId;
  tasks: Task[];
  compact?: boolean;
};

export type NotesProps = {
  notes: string;
  onNotesChange: (notes: string) => void;
};

export type WorkspaceViewProps = MatrixProps & NotesProps & TimerProps;

export type OverviewViewProps = WorkspaceViewProps & {
  completedTasks: number;
  onNavigate: (view: ViewId) => void;
  onQuote: () => void;
  pendingTasks: number;
  quote: string;
  summary: FocusSummary;
};
