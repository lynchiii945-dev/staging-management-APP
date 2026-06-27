import React, { useState } from "react";
import { User } from "../types";
import { useTasks } from "../hooks/useTasks";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { statusMap, cn } from "../lib/utils";
import {
  MapPin,
  AlertTriangle,
  Clock,
  Camera,
  CheckSquare,
  FileText,
  QrCode,
} from "lucide-react";

export default function ForemanView({ user }: { user: User }) {
  const { tasks, uploadPhotosAndRequestInspection, updateTaskStatus } =
    useTasks();
  const [activeTask, setActiveTask] = useState<string | null>(null);

  const foremanName = user.name;
  const myTasks = tasks.filter(
    (t) =>
      t.assignedForeman === foremanName &&
      (t.status === "IN_PROGRESS" || t.status === "COMPLETED"),
  );

  const pendingTasks = myTasks.filter((t) => t.status === "IN_PROGRESS");
  const completedTasks = myTasks.filter((t) => t.status === "COMPLETED");

  const handleFinishWork = (taskId: string) => {
    // Simulate photo upload
    const mockPhotos = [
      "https://images.unsplash.com/photo-1541888081622-c439169a9b9a?w=500&q=80",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80",
    ];
    uploadPhotosAndRequestInspection(taskId, mockPhotos);
    setActiveTask(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-slate-900 text-white px-4 py-4 sticky top-0 z-10">
        <h1 className="font-bold text-lg">班组长工作台</h1>
        <p className="text-slate-300 text-sm mt-1">当前班组: {foremanName}</p>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-6">
        <section>
          <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" /> 待施工任务 (
            {pendingTasks.length})
          </h2>
          <div className="space-y-4">
            {pendingTasks.length === 0 ? (
              <p className="text-slate-500 text-sm p-4 bg-white rounded-lg border border-slate-200 text-center">
                暂无待办任务
              </p>
            ) : (
              pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                >
                  <div className="flex justify-between items-start mb-3">
                    <Badge
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200"
                    >
                      {task.type}
                    </Badge>
                    <span className="text-xs font-mono text-slate-400">
                      {task.id}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-800 text-lg mb-2 flex items-start gap-1">
                    <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    {task.location}
                  </h3>

                  <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-700 mb-4 border border-slate-100">
                    <p>
                      <span className="text-slate-500 mr-2">荷载要求:</span>
                      {task.loadRequirement}
                    </p>
                    <p className="mt-1">
                      <span className="text-slate-500 mr-2">申请人:</span>
                      {task.applicantName}
                    </p>
                    {task.description && (
                      <p className="mt-1">
                        <span className="text-slate-500 mr-2">说明:</span>
                        {task.description}
                      </p>
                    )}
                  </div>

                  {activeTask === task.id ? (
                    <div className="border-t border-slate-100 pt-4 mt-2 animate-in fade-in slide-in-from-top-2">
                      <p className="text-sm font-medium text-slate-800 mb-3">
                        上传施工完工照片 (至少2张)
                      </p>
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="aspect-square bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-200 transition-colors">
                          <Camera className="w-6 h-6 mb-1" />
                          <span className="text-xs">全景照</span>
                        </div>
                        <div className="aspect-square bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-200 transition-colors">
                          <Camera className="w-6 h-6 mb-1" />
                          <span className="text-xs">细节照</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          className="flex-1"
                          onClick={() => handleFinishWork(task.id)}
                        >
                          提交验收
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setActiveTask(null)}
                        >
                          取消
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => setActiveTask(task.id)}
                    >
                      施工完毕，申请验收
                    </Button>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        <section>
          <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-green-500" /> 已完成任务
          </h2>
          <div className="space-y-3">
            {completedTasks.length === 0 ? (
              <p className="text-slate-500 text-sm p-4 text-center">
                暂无历史任务
              </p>
            ) : (
              completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white p-3 rounded-lg border border-slate-200 flex justify-between items-center opacity-80"
                >
                  <div>
                    <p className="font-bold text-slate-800 text-sm">
                      {task.location}
                    </p>
                    <p className="text-xs text-slate-500">
                      {task.type} - {task.expectedDate}
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="gap-1 text-slate-600"
                  >
                    <QrCode className="w-4 h-4" /> 生成安全牌
                  </Button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
