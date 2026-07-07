import { useCallback, useEffect, useState } from "react";
import type { StaffTask, StaffTaskComment, StaffTaskImage } from "@/lib/staff-portal-data";
import { STAFF_TASKS } from "@/lib/staff-portal-data";

const STORAGE_KEY = "staff-portal-tasks";

function loadTasks(): StaffTask[] {
  if (typeof window === "undefined") return STAFF_TASKS;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as StaffTask[];
  } catch {
    // fall through to defaults
  }
  return STAFF_TASKS;
}

export function useStaffTasks() {
  const [tasks, setTasks] = useState<StaffTask[]>(loadTasks);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const updateTask = useCallback((id: string, updater: (task: StaffTask) => StaffTask) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? updater(t) : t)));
  }, []);

  const markCompleted = useCallback((id: string) => {
    updateTask(id, (t) => ({
      ...t,
      status: "completed",
      checklistDone: t.checklistTotal ?? t.checklistDone,
    }));
  }, [updateTask]);

  const markInProgress = useCallback((id: string) => {
    updateTask(id, (t) => ({ ...t, status: t.status === "completed" ? "in_progress" : "in_progress" }));
  }, [updateTask]);

  const addComment = useCallback((id: string, author: string, text: string) => {
    const comment: StaffTaskComment = {
      id: `c-${Date.now()}`,
      author,
      text,
      createdAt: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }),
    };
    updateTask(id, (t) => ({ ...t, comments: [...t.comments, comment] }));
  }, [updateTask]);

  const addImages = useCallback((id: string, files: FileList | File[]) => {
    const fileArr = Array.from(files);
    const images: StaffTaskImage[] = fileArr.map((file) => ({
      id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      url: URL.createObjectURL(file),
      uploadedAt: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }),
    }));
    updateTask(id, (t) => ({ ...t, images: [...t.images, ...images] }));
  }, [updateTask]);

  const resetTasks = useCallback(() => {
    setTasks(STAFF_TASKS);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { tasks, markCompleted, markInProgress, addComment, addImages, resetTasks };
}
