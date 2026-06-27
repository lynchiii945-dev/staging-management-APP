import React, { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { Task, TaskStatus, User, PRESET_USERS } from "../types";
import { statusMap, cn } from "../lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Clock,
  MapPin,
  User as UserIcon,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";

export default function SupervisorView({ user }: { user?: User }) {
  const { tasks, updateTaskStatus, assignForeman } = useTasks(user);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const columns: { id: TaskStatus; label: string }[] = [
    { id: "PENDING_REVIEW", label: "待审核" },
    { id: "PENDING_SCHEDULE", label: "待排班" },
    { id: "IN_PROGRESS", label: "施工中" },
    { id: "PENDING_INSPECTION", label: "待验收" },
    { id: "COMPLETED", label: "已完成" },
  ];

  const handleApprove = (taskId: string) => {
    updateTaskStatus(taskId, "PENDING_SCHEDULE");
    setSelectedTask(null);
  };

  const handleReject = (taskId: string) => {
    updateTaskStatus(taskId, "REJECTED");
    setSelectedTask(null);
  };

  const handleAssign = (taskId: string, foreman: string) => {
    assignForeman(taskId, foreman);
    setSelectedTask(null);
  };

  return (
    <div className="flex h-full flex-col bg-slate-100">
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex justify-between items-center sticky top-0 z-10 shadow-sm">
        <h1 className="font-bold text-slate-800">{user?.name} 工作台</h1>
        <Badge variant="secondary" className="bg-slate-100">
          {tasks.length} 总任务
        </Badge>
      </div>

      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex gap-4 h-full min-w-max pb-4">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.id);
            return (
              <div
                key={col.id}
                className="w-80 flex flex-col bg-slate-200/50 rounded-xl p-3 shrink-0"
              >
                <div className="flex justify-between items-center mb-3 px-1">
                  <h3 className="font-semibold text-slate-700">{col.label}</h3>
                  <Badge
                    variant="secondary"
                    className="bg-white/60 text-slate-600"
                  >
                    {colTasks.length}
                  </Badge>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3">
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm cursor-pointer hover:border-slate-300 transition-colors"
                      onClick={() => setSelectedTask(task)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <Badge
                          variant="outline"
                          className="bg-slate-50 text-xs"
                        >
                          {task.type}
                        </Badge>
                        <span className="text-xs font-mono text-slate-400">
                          {task.id}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm mb-1">
                        {task.location}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                        <UserIcon className="w-3 h-3" /> {task.applicantName}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" /> 期望: {task.expectedDate}
                      </div>
                      {task.assignedForeman && (
                        <div className="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-600 font-medium flex items-center justify-between">
                          <span>班组: {task.assignedForeman}</span>
                        </div>
                      )}
                    </div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="text-center py-8 text-sm text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                      无任务
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal Simulation */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                任务详情{" "}
                <Badge
                  className={statusMap[selectedTask.status].color}
                  variant="outline"
                >
                  {statusMap[selectedTask.status].label}
                </Badge>
              </h2>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                &times;
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-500 mb-1">需求类型</p>
                  <p className="font-medium text-slate-800">
                    {selectedTask.type}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-1">具体位置</p>
                  <p className="font-medium text-slate-800">
                    {selectedTask.location}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-1">申请人</p>
                  <p className="font-medium text-slate-800">
                    {selectedTask.applicantName}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-1">期望时间</p>
                  <p className="font-medium text-slate-800">
                    {selectedTask.expectedDate}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-500 mb-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> 荷载要求
                  </p>
                  <p className="font-medium text-slate-800">
                    {selectedTask.loadRequirement}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <p className="text-slate-500 mb-1">详细说明</p>
                <p className="text-slate-700">
                  {selectedTask.description || "无"}
                </p>
              </div>

              {selectedTask.photos && (
                <div>
                  <p className="text-slate-500 mb-2">现场照片</p>
                  <div className="flex gap-2 overflow-x-auto">
                    {selectedTask.photos.map((p, i) => (
                      <img
                        key={i}
                        src={p}
                        alt="现场"
                        className="w-24 h-24 object-cover rounded-lg border border-slate-200"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
              {selectedTask.status === "PENDING_REVIEW" && (
                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => handleApprove(selectedTask.id)}
                  >
                    审核通过 (入库)
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => handleReject(selectedTask.id)}
                  >
                    打回修改
                  </Button>
                </div>
              )}
              {selectedTask.status === "PENDING_SCHEDULE" && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-slate-700">
                    派发给班组
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESET_USERS.filter((u) => u.role === "FOREMAN").map(
                      (foreman) => (
                        <Button
                          key={foreman.id}
                          variant="outline"
                          onClick={() =>
                            handleAssign(selectedTask.id, foreman.name)
                          }
                        >
                          {foreman.name}
                        </Button>
                      ),
                    )}
                  </div>
                </div>
              )}
              {selectedTask.status === "IN_PROGRESS" && (
                <div className="text-center text-slate-500 text-sm">
                  等待班组施工完成并上传照片...
                </div>
              )}
              {selectedTask.status === "PENDING_INSPECTION" && (
                <div className="text-center text-slate-500 text-sm">
                  等待申请人【{selectedTask.applicantName}】验收
                </div>
              )}
              {selectedTask.status === "COMPLETED" && (
                <div className="text-center text-green-600 text-sm font-medium">
                  任务已闭环，安全牌已生成。
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
