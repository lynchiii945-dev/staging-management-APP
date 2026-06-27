import { useState, useEffect } from "react";
import { Task, TaskStatus, User } from "../types";
import { toast } from "sonner";

// A simple beep sound for notifications
const playNotificationSound = () => {
  try {
    const audioCtx = new (
      window.AudioContext || (window as any).webkitAudioContext
    )();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
    oscillator.frequency.exponentialRampToValueAtTime(
      440,
      audioCtx.currentTime + 0.1,
    ); // Drop to A4

    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioCtx.currentTime + 0.5,
    );

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.5);
  } catch (e) {
    console.error("Audio playback failed", e);
  }
};

export function useTasks(user?: User) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch("/api/tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    }
  };

  useEffect(() => {
    fetchTasks();

    if (!user) return;

    const eventSource = new EventSource("/api/events");

    eventSource.addEventListener("TASK_CREATED", (e) => {
      const task = JSON.parse(e.data) as Task;
      if (user.role === "SUPERVISOR") {
        playNotificationSound();
        toast.info(`新作业申请：${task.location}`, {
          description: `${task.applicantName} 提交了新的搭设申请`,
        });
      }
      fetchTasks();
    });

    eventSource.addEventListener("TASK_UPDATED", (e) => {
      const task = JSON.parse(e.data) as Task;

      // If task assigned to foreman
      if (
        task.status === "IN_PROGRESS" &&
        user.role === "FOREMAN" &&
        task.assignedForeman === user.name
      ) {
        playNotificationSound();
        toast.success(`收到新派单：${task.location}`, {
          description: `作业要求：${task.loadRequirement}负载`,
        });
      }

      // If task ready for inspection
      if (
        task.status === "PENDING_INSPECTION" &&
        user.role === "APPLICANT" &&
        task.applicantName.startsWith(user.name)
      ) {
        playNotificationSound();
        toast.info(`作业点待验收：${task.location}`, {
          description: `搭设已完成，请前往验收`,
        });
      }

      // If task completed
      if (task.status === "COMPLETED" && user.role === "SUPERVISOR") {
        playNotificationSound();
        toast.success(`作业点已完工：${task.location}`, {
          description: `验收通过，作业点已正式投用`,
        });
      }

      fetchTasks();
    });

    return () => {
      eventSource.close();
    };
  }, [user]);

  const addTask = async (task: Omit<Task, "id" | "createdAt" | "status">) => {
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });
      const newTask = await response.json();
      // State updated via SSE
    } catch (error) {
      console.error("Failed to add task", error);
    }
  };

  const updateTaskStatus = async (id: string, status: TaskStatus) => {
    try {
      await fetch(`/api/tasks/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });
      // State updated via SSE
    } catch (error) {
      console.error("Failed to update task status", error);
    }
  };

  const assignForeman = async (id: string, foreman: string) => {
    try {
      await fetch(`/api/tasks/${id}/foreman`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ foreman }),
      });
      // State updated via SSE
    } catch (error) {
      console.error("Failed to assign foreman", error);
    }
  };

  const uploadPhotosAndRequestInspection = async (
    id: string,
    photos: string[],
  ) => {
    try {
      await fetch(`/api/tasks/${id}/inspection`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ photos }),
      });
      // State updated via SSE
    } catch (error) {
      console.error("Failed to request inspection", error);
    }
  };

  return {
    tasks,
    addTask,
    updateTaskStatus,
    assignForeman,
    uploadPhotosAndRequestInspection,
  };
}
