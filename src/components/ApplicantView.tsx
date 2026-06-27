import React, { useState } from "react";
import { Task, TaskType, LoadRequirement, User } from "../types";
import { useTasks } from "../hooks/useTasks";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { statusMap, cn } from "../lib/utils";
import {
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  AlertTriangle,
  Package,
  Calendar,
} from "lucide-react";

export default function ApplicantView({ user }: { user: User }) {
  const { tasks, addTask, updateTaskStatus } = useTasks();
  const [activeTab, setActiveTab] = useState<"form" | "list">("list");
  const [formData, setFormData] = useState({
    type: "搭设" as TaskType,
    location: "",
    loadRequirement: "轻型" as LoadRequirement,
    expectedDate: "",
    description: "",
    applicantName: user.department
      ? `${user.name} (${user.department})`
      : user.name,
    workersCount: 2,
    timeSlot: "MORNING" as "MORNING" | "AFTERNOON",
  });

  const myTasks = tasks.filter(
    (t) => t.applicantName === formData.applicantName,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask(formData);
    setActiveTab("list");
    setFormData({
      ...formData,
      location: "",
      expectedDate: "",
      description: "",
    });
  };

  const handleApproveInspection = (taskId: string) => {
    updateTaskStatus(taskId, "COMPLETED");
  };

  const handleRejectInspection = (taskId: string) => {
    updateTaskStatus(taskId, "IN_PROGRESS"); // Send back to foreman
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 py-3 flex gap-4">
        <button
          className={cn(
            "text-sm font-medium pb-2 border-b-2 transition-colors",
            activeTab === "list"
              ? "border-slate-900 text-slate-900"
              : "border-transparent text-slate-500",
          )}
          onClick={() => setActiveTab("list")}
        >
          我的申请
        </button>
        <button
          className={cn(
            "text-sm font-medium pb-2 border-b-2 transition-colors",
            activeTab === "form"
              ? "border-slate-900 text-slate-900"
              : "border-transparent text-slate-500",
          )}
          onClick={() => setActiveTab("form")}
        >
          新建申请
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {activeTab === "form" ? (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 max-w-md mx-auto bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800 mb-4">
              脚手架作业申请单
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Package className="w-4 h-4" /> 需求类型
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["搭设", "修改", "拆除", "加固", "安全检查"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, type: type as TaskType })
                    }
                    className={cn(
                      "px-2 py-1.5 text-sm rounded-md border",
                      formData.type === type
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-200",
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> 具体位置
              </label>
              <Input
                required
                placeholder="例如: 1号装置区-A轴线"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> 荷载要求
              </label>
              <select
                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
                value={formData.loadRequirement}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    loadRequirement: e.target.value as LoadRequirement,
                  })
                }
              >
                <option value="轻型">轻型 (人员通行及轻型工具)</option>
                <option value="中型">中型 (一般检修作业)</option>
                <option value="重型">重型 (承重、吊装)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> 期望完成时间
              </label>
              <Input
                type="date"
                required
                value={formData.expectedDate}
                onChange={(e) =>
                  setFormData({ ...formData, expectedDate: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">时段</label>
              <select
                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
                value={formData.timeSlot}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    timeSlot: e.target.value as "MORNING" | "AFTERNOON",
                  })
                }
              >
                <option value="MORNING">上午</option>
                <option value="AFTERNOON">下午</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                详细说明 (选填)
              </label>
              <Textarea
                placeholder="请描述具体作业内容、高度、配合要求等"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <Button type="submit" className="w-full mt-6">
              提交申请
            </Button>
          </form>
        ) : (
          <div className="space-y-4 max-w-md mx-auto">
            {/* Applicant Dashboard Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                <span className="text-xs text-slate-500 mb-1">总申请</span>
                <span className="text-xl font-bold text-slate-800">
                  {myTasks.length}
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                <span className="text-xs text-slate-500 mb-1">待验收</span>
                <span className="text-xl font-bold text-yellow-600">
                  {
                    myTasks.filter((t) => t.status === "PENDING_INSPECTION")
                      .length
                  }
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                <span className="text-xs text-slate-500 mb-1">已完成</span>
                <span className="text-xl font-bold text-green-600">
                  {myTasks.filter((t) => t.status === "COMPLETED").length}
                </span>
              </div>
            </div>

            {myTasks.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                暂无申请记录
              </div>
            ) : (
              myTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-500">
                        {task.id}
                      </span>
                      <Badge variant="outline" className="bg-slate-50">
                        {task.type}
                      </Badge>
                    </div>
                    <Badge
                      className={statusMap[task.status].color}
                      variant="outline"
                    >
                      {statusMap[task.status].label}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">
                      {task.location}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {task.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />{" "}
                      {task.loadRequirement}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 期望: {task.expectedDate}
                    </span>
                  </div>

                  {task.status === "PENDING_REVIEW" && (
                    <div className="mt-2 pt-3 border-t border-slate-100 flex justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-slate-500 border-slate-200"
                        onClick={() => updateTaskStatus(task.id, "CANCELLED")}
                      >
                        取消申请
                      </Button>
                    </div>
                  )}

                  {task.status === "PENDING_INSPECTION" && task.photos && (
                    <div className="mt-2 pt-3 border-t border-slate-100">
                      <p className="text-sm font-medium text-slate-800 mb-2 flex items-center gap-1">
                        <Camera className="w-4 h-4" /> 现场施工照片
                      </p>
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {task.photos.map((photo, idx) => (
                          <img
                            key={idx}
                            src={photo}
                            alt="现场照片"
                            className="w-24 h-24 object-cover rounded-md border border-slate-200 flex-shrink-0"
                          />
                        ))}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button
                          className="flex-1"
                          onClick={() => handleApproveInspection(task.id)}
                        >
                          验收通过
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                          onClick={() => handleRejectInspection(task.id)}
                        >
                          不合格打回
                        </Button>
                      </div>
                    </div>
                  )}
                  {task.status === "COMPLETED" && (
                    <div className="mt-2 pt-3 border-t border-slate-100 flex items-center gap-2 text-green-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />{" "}
                      验收已通过，安全牌(绿牌)已生效
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
