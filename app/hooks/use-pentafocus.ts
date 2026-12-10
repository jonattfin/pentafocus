"use client";

import type { FormEventHandler } from "react";
import { useEffect, useMemo, useState } from "react";
import { initialSummary, STORAGE_KEYS, starterTasks } from "../pentafocus-data";
import type { ElementId, FocusSummary, Task } from "../types";

function isTaskArray(value: unknown): value is Task[] {
  return (
    Array.isArray(value) &&
    value.every(
      (task) =>
        typeof task.id === "string" &&
        typeof task.title === "string" &&
        ["fire", "water", "wind", "earth"].includes(task.element) &&
        typeof task.done === "boolean" &&
        typeof task.orbit === "boolean",
    )
  );
}

function isFocusSummary(value: unknown): value is FocusSummary {
  if (!value || typeof value !== "object") return false;
  const summary = value as Record<string, unknown>;
  return (
    typeof summary.sessions === "number" &&
    typeof summary.focusMinutes === "number" &&
    typeof summary.streak === "number" &&
    Array.isArray(summary.weekMinutes) &&
    summary.weekMinutes.length === 7 &&
    summary.weekMinutes.every((minutes) => typeof minutes === "number")
  );
}

function readStoredValue<T>(
  key: string,
  validate: (value: unknown) => value is T,
): T | null {
  const stored = window.localStorage.getItem(key);
  if (!stored) return null;

  try {
    const parsed: unknown = JSON.parse(stored);
    if (validate(parsed)) return parsed;
    console.error(`Saved PentaFocus data for "${key}" has an invalid shape.`);
  } catch (error) {
    console.error(`Could not read saved PentaFocus data for "${key}".`, error);
  }
  return null;
}

export function usePentaFocus() {
  const [tasks, setTasks] = useState<Task[]>(starterTasks);
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState(initialSummary);
  const [hydrated, setHydrated] = useState(false);
  const [taskDraft, setTaskDraft] = useState("");
  const [taskElement, setTaskElement] = useState<ElementId>("fire");
  const [minutes, setMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    try {
      const savedTasks = readStoredValue(STORAGE_KEYS.tasks, isTaskArray);
      if (savedTasks) setTasks(savedTasks);

      const savedSummary = readStoredValue(
        STORAGE_KEYS.summary,
        isFocusSummary,
      );
      if (savedSummary) setSummary(savedSummary);

      const savedNotes = window.localStorage.getItem(STORAGE_KEYS.notes);
      if (savedNotes !== null) setNotes(savedNotes);
    } catch (error) {
      console.error(
        "Could not load PentaFocus data from browser storage.",
        error,
      );
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const intervalId = window.setInterval(() => {
      setTimeLeft((remaining) => Math.max(remaining - 1, 0));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || timeLeft !== 0) return;
    setIsRunning(false);
    setSummary((current) => {
      const weekMinutes = [...current.weekMinutes];
      weekMinutes[weekMinutes.length - 1] += minutes;
      return {
        sessions: current.sessions + 1,
        focusMinutes: current.focusMinutes + minutes,
        streak: current.streak + 1,
        weekMinutes,
      };
    });
  }, [isRunning, minutes, timeLeft]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
      window.localStorage.setItem(STORAGE_KEYS.notes, notes);
      window.localStorage.setItem(
        STORAGE_KEYS.summary,
        JSON.stringify(summary),
      );
    } catch (error) {
      console.error(
        "Could not save PentaFocus data to browser storage.",
        error,
      );
    }
  }, [hydrated, notes, summary, tasks]);

  const activeTask = useMemo(
    () => tasks.find((task) => task.orbit && !task.done),
    [tasks],
  );
  const completedTasks = tasks.filter((task) => task.done).length;
  const pendingTasks = tasks.length - completedTasks;
  const progress = (minutes * 60 - timeLeft) / (minutes * 60);

  function chooseDuration(nextMinutes: number) {
    if (isRunning) return;
    setMinutes(nextMinutes);
    setTimeLeft(nextMinutes * 60);
  }

  function toggleTimer() {
    if (timeLeft === 0 && !isRunning) setTimeLeft(minutes * 60);
    setIsRunning((running) => !running);
  }

  function resetTimer() {
    setIsRunning(false);
    setTimeLeft(minutes * 60);
  }

  const addTask: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const title = taskDraft.trim();
    if (!title) return;
    setTasks((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title,
        element: taskElement,
        done: false,
        orbit: false,
      },
    ]);
    setTaskDraft("");
  };

  function updateTask(taskId: string, update: Partial<Task>) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) {
          return update.orbit ? { ...task, orbit: false } : task;
        }
        return { ...task, ...update };
      }),
    );
  }

  function deleteTask(taskId: string) {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  }

  function toggleComplete(task: Task) {
    updateTask(task.id, { done: !task.done, orbit: false });
  }

  function toggleOrbit(task: Task) {
    updateTask(task.id, { orbit: !task.orbit, done: false });
  }

  return {
    activeTask,
    completedTasks,
    isRunning,
    minutes,
    notes,
    onAddTask: addTask,
    onDeleteTask: deleteTask,
    onNotesChange: setNotes,
    onSelectDuration: chooseDuration,
    onTaskDraftChange: setTaskDraft,
    onTaskElementChange: setTaskElement,
    onToggleComplete: toggleComplete,
    onToggleOrbit: toggleOrbit,
    onToggleTimer: toggleTimer,
    onResetTimer: resetTimer,
    pendingTasks,
    progress,
    summary,
    taskDraft,
    taskElement,
    tasks,
    timeLeft,
  };
}
