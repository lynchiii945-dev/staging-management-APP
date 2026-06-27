import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const statusMap = {
  PENDING_REVIEW: {
    label: "待审核",
    color: "bg-orange-100 text-orange-700 border-orange-200",
  },
  PENDING_SCHEDULE: {
    label: "待排班",
    color: "bg-blue-100 text-blue-700 border-blue-200",
  },
  IN_PROGRESS: {
    label: "施工中",
    color: "bg-purple-100 text-purple-700 border-purple-200",
  },
  PENDING_INSPECTION: {
    label: "待验收",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  COMPLETED: {
    label: "已完成",
    color: "bg-green-100 text-green-700 border-green-200",
  },
  CANCELLED: {
    label: "已取消",
    color: "bg-slate-100 text-slate-500 border-slate-200",
  },
  REJECTED: {
    label: "已打回",
    color: "bg-red-100 text-red-700 border-red-200",
  },
};
