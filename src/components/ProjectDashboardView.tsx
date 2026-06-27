import React, { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import {
  Users,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Clock,
  BarChart3,
  CalendarDays,
} from "lucide-react";
import { cn } from "../lib/utils";
import { Task, User } from "../types";
import { isThisWeek, isThisMonth, parseISO } from "date-fns";

export default function ProjectDashboardView({ user }: { user?: User }) {
  const { tasks } = useTasks(user);
  const [activeTab, setActiveTab] = useState<"TODAY" | "STATS">("TODAY");
  const [statsPeriod, setStatsPeriod] = useState<"WEEK" | "MONTH">("WEEK");

  const todayTasks = tasks; // For mock purposes, using all tasks for "today"

  const totalSites = todayTasks.length;
  const totalWorkers = todayTasks.reduce(
    (acc, task) => acc + (task.workersCount || 0),
    0,
  );

  const morningTasks = todayTasks.filter((t) => t.timeSlot === "MORNING");
  const afternoonTasks = todayTasks.filter(
    (t) => t.timeSlot === "AFTERNOON" || !t.timeSlot,
  );

  const isDelayed = (task: Task) => {
    const today = new Date().toISOString().split("T")[0];
    return task.expectedDate < today && task.status !== "COMPLETED";
  };

  const getTaskColor = (task: Task) => {
    if (task.status === "COMPLETED")
      return "bg-green-500 text-white shadow-green-500/20";
    if (isDelayed(task)) return "bg-red-500 text-white shadow-red-500/20";
    return "bg-white text-slate-800 border-slate-200";
  };

  const getIconColor = (task: Task) => {
    if (task.status === "COMPLETED" || isDelayed(task))
      return "text-white opacity-90";
    return "text-slate-400";
  };

  const getSubTextColor = (task: Task) => {
    if (task.status === "COMPLETED" || isDelayed(task)) return "text-white/90";
    return "text-slate-500";
  };

  // --- Statistics Logic ---
  const filteredStatsTasks = tasks.filter((task) => {
    try {
      const date = parseISO(task.createdAt);
      if (statsPeriod === "WEEK") return isThisWeek(date, { weekStartsOn: 1 });
      return isThisMonth(date);
    } catch {
      return true;
    }
  });

  const statsTotalApplied = filteredStatsTasks.length;
  const statsCompleted = filteredStatsTasks.filter(
    (t) => t.status === "COMPLETED",
  ).length;
  const statsCompletionRate =
    statsTotalApplied > 0
      ? Math.round((statsCompleted / statsTotalApplied) * 100)
      : 0;
  const statsTotalWorkers = filteredStatsTasks.reduce(
    (acc, t) => acc + (t.workersCount || 0),
    0,
  );
  const statsTotalSites = statsTotalApplied;

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-auto pb-6 relative">
      {/* Top Tabs */}
      <div className="bg-slate-900 px-4 pt-4 pb-2 flex gap-4 sticky top-0 z-20">
        <button
          className={cn(
            "text-sm font-medium pb-2 border-b-2 transition-colors",
            activeTab === "TODAY"
              ? "border-white text-white"
              : "border-transparent text-slate-400",
          )}
          onClick={() => setActiveTab("TODAY")}
        >
          今日看板
        </button>
        <button
          className={cn(
            "text-sm font-medium pb-2 border-b-2 transition-colors",
            activeTab === "STATS"
              ? "border-white text-white"
              : "border-transparent text-slate-400",
          )}
          onClick={() => setActiveTab("STATS")}
        >
          数据统计
        </button>
      </div>

      {activeTab === "TODAY" ? (
        <>
          {/* Top section: Summary */}
          <div className="bg-slate-900 text-white p-5 rounded-b-[2rem] shadow-lg shrink-0 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            <div className="flex gap-4 relative z-10">
              <div className="flex-1 bg-white/10 rounded-2xl p-4 flex flex-col items-center justify-center border border-white/10 backdrop-blur-md">
                <span className="text-slate-300 text-xs font-medium mb-1">
                  作业点总数
                </span>
                <span className="text-3xl font-black text-white">
                  {totalSites}
                </span>
              </div>
              <div className="flex-1 bg-white/10 rounded-2xl p-4 flex flex-col items-center justify-center border border-white/10 backdrop-blur-md">
                <span className="text-slate-300 text-xs font-medium mb-1">
                  现场总人数
                </span>
                <span className="text-3xl font-black text-white">
                  {totalWorkers}
                </span>
              </div>
            </div>
          </div>

          {/* Middle section: Morning */}
          <div className="px-5 pt-6 shrink-0">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-1.5 h-5 bg-blue-500 rounded-full"></div>
              <h3 className="font-bold text-slate-800 text-base">
                上午作业安排
              </h3>
              <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full ml-auto">
                {morningTasks.length} 个点
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {morningTasks.map((task) => (
                <div
                  key={task.id}
                  className={cn(
                    "p-3.5 rounded-2xl border shadow-sm flex flex-col gap-3 transition-all",
                    getTaskColor(task),
                  )}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm leading-snug flex items-start gap-1.5">
                      <MapPin
                        className={cn(
                          "w-4 h-4 shrink-0 mt-0.5",
                          getIconColor(task),
                        )}
                      />
                      {task.location}
                    </h4>
                    {task.status === "COMPLETED" ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-white" />
                    ) : isDelayed(task) ? (
                      <AlertCircle className="w-5 h-5 shrink-0 text-white" />
                    ) : (
                      <Clock className="w-5 h-5 shrink-0 text-blue-500" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "flex justify-between items-center text-xs font-medium",
                      getSubTextColor(task),
                    )}
                  >
                    <span>{task.type}</span>
                    <span className="flex items-center gap-1 bg-black/10 px-2 py-1 rounded-full">
                      <Users className="w-3.5 h-3.5" />
                      {task.workersCount || 0} 人
                    </span>
                  </div>
                </div>
              ))}
              {morningTasks.length === 0 && (
                <p className="text-sm text-slate-400 col-span-2 text-center py-6 bg-slate-100 rounded-2xl border border-slate-200 border-dashed">
                  无上午作业
                </p>
              )}
            </div>
          </div>

          {/* Bottom section: Afternoon */}
          <div className="px-5 pt-6 shrink-0">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-1.5 h-5 bg-orange-500 rounded-full"></div>
              <h3 className="font-bold text-slate-800 text-base">
                下午作业安排
              </h3>
              <span className="text-xs font-medium bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full ml-auto">
                {afternoonTasks.length} 个点
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {afternoonTasks.map((task) => (
                <div
                  key={task.id}
                  className={cn(
                    "p-3.5 rounded-2xl border shadow-sm flex flex-col gap-3 transition-all",
                    getTaskColor(task),
                  )}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm leading-snug flex items-start gap-1.5">
                      <MapPin
                        className={cn(
                          "w-4 h-4 shrink-0 mt-0.5",
                          getIconColor(task),
                        )}
                      />
                      {task.location}
                    </h4>
                    {task.status === "COMPLETED" ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-white" />
                    ) : isDelayed(task) ? (
                      <AlertCircle className="w-5 h-5 shrink-0 text-white" />
                    ) : (
                      <Clock className="w-5 h-5 shrink-0 text-blue-500" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "flex justify-between items-center text-xs font-medium",
                      getSubTextColor(task),
                    )}
                  >
                    <span>{task.type}</span>
                    <span className="flex items-center gap-1 bg-black/10 px-2 py-1 rounded-full">
                      <Users className="w-3.5 h-3.5" />
                      {task.workersCount || 0} 人
                    </span>
                  </div>
                </div>
              ))}
              {afternoonTasks.length === 0 && (
                <p className="text-sm text-slate-400 col-span-2 text-center py-6 bg-slate-100 rounded-2xl border border-slate-200 border-dashed">
                  无下午作业
                </p>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="p-5 flex flex-col gap-6">
          <div className="flex bg-slate-200/60 p-1 rounded-xl">
            <button
              className={cn(
                "flex-1 py-1.5 text-sm font-medium rounded-lg transition-colors",
                statsPeriod === "WEEK"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600",
              )}
              onClick={() => setStatsPeriod("WEEK")}
            >
              本周数据
            </button>
            <button
              className={cn(
                "flex-1 py-1.5 text-sm font-medium rounded-lg transition-colors",
                statsPeriod === "MONTH"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600",
              )}
              onClick={() => setStatsPeriod("MONTH")}
            >
              本月数据
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <CalendarDays className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-medium">累计申请数</span>
              </div>
              <div className="text-3xl font-black text-slate-800">
                {statsTotalApplied}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span className="text-xs font-medium">累计完工数</span>
              </div>
              <div className="text-3xl font-black text-slate-800">
                {statsCompleted}
              </div>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl shadow-sm col-span-2 flex flex-col text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10">
                <BarChart3 className="w-32 h-32 -mr-6 -mt-6" />
              </div>
              <div className="flex items-center gap-2 text-slate-300 mb-2 relative z-10">
                <BarChart3 className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium">任务完成率</span>
              </div>
              <div className="flex items-end gap-2 relative z-10">
                <div className="text-5xl font-black">{statsCompletionRate}</div>
                <div className="text-xl font-bold mb-1">%</div>
              </div>
              <div className="mt-4 h-2 w-full bg-white/10 rounded-full overflow-hidden relative z-10">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                  style={{ width: `${statsCompletionRate}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <Users className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-medium">总人工数</span>
              </div>
              <div className="text-3xl font-black text-slate-800">
                {statsTotalWorkers}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <MapPin className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-medium">作业点总数</span>
              </div>
              <div className="text-3xl font-black text-slate-800">
                {statsTotalSites}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
