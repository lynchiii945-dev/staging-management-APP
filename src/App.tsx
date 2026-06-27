/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import ApplicantView from "./components/ApplicantView";
import SupervisorView from "./components/SupervisorView";
import ForemanView from "./components/ForemanView";
import ProjectDashboardView from "./components/ProjectDashboardView";
import LoginView from "./components/LoginView";
import { User } from "./types";
import { cn } from "./lib/utils";
import { Toaster } from "sonner";
import {
  HardHat,
  ClipboardList,
  Settings,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const roleMap: Record<string, string> = {
  SUPERVISOR: "主管",
  APPLICANT: "申请单位",
  FOREMAN: "施工班组",
  VIEWER: "看板查看",
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [supervisorTab, setSupervisorTab] = useState<"DASHBOARD" | "TASKS">(
    "DASHBOARD",
  );

  if (!user) {
    return (
      <div className="flex flex-col h-screen w-full bg-slate-950 font-sans mx-auto max-w-md shadow-2xl relative overflow-hidden sm:rounded-3xl sm:h-[90vh] sm:my-auto sm:border-[8px] sm:border-slate-900">
        <div className="h-6 w-full bg-slate-900 hidden sm:flex items-center justify-between px-4 text-[10px] text-slate-400 font-medium z-10 shrink-0">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-2.5 border border-slate-400 rounded-[2px] relative">
              <div className="absolute inset-[1px] bg-slate-400 rounded-[1px] w-3"></div>
            </div>
          </div>
        </div>
        <LoginView onLogin={setUser} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-full bg-slate-950 font-sans mx-auto max-w-md shadow-2xl relative overflow-hidden sm:rounded-3xl sm:h-[90vh] sm:my-auto sm:border-[8px] sm:border-slate-900">
      <Toaster position="top-center" richColors />
      {/* Top Header - Mock Status Bar */}
      <div className="h-6 w-full bg-slate-900 hidden sm:flex items-center justify-between px-4 text-[10px] text-slate-400 font-medium shrink-0">
        <span>9:41</span>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-2.5 border border-slate-400 rounded-[2px] relative">
            <div className="absolute inset-[1px] bg-slate-400 rounded-[1px] w-3"></div>
          </div>
        </div>
      </div>

      {/* User Info Bar */}
      <div className="bg-slate-900 px-4 py-2 flex justify-between items-center border-b border-slate-800 shrink-0">
        <div className="text-white text-sm font-medium flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs">
            {user.name[0]}
          </div>
          {user.name}{" "}
          <span className="text-slate-400 text-xs">({roleMap[user.role]})</span>
        </div>
        <button
          onClick={() => setUser(null)}
          className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden bg-white relative">
        {user.role === "APPLICANT" && <ApplicantView user={user} />}
        {user.role === "FOREMAN" && <ForemanView user={user} />}
        {user.role === "VIEWER" && <ProjectDashboardView user={user} />}
        {user.role === "SUPERVISOR" &&
          (supervisorTab === "DASHBOARD" ? (
            <ProjectDashboardView user={user} />
          ) : (
            <SupervisorView user={user} />
          ))}
      </div>

      {/* Supervisor Navigation */}
      {user.role === "SUPERVISOR" && (
        <div className="bg-slate-900 px-2 py-2 flex justify-between items-center gap-1 border-t border-slate-800 shrink-0">
          <button
            onClick={() => setSupervisorTab("DASHBOARD")}
            className={cn(
              "flex flex-1 flex-col items-center justify-center py-2 rounded-lg text-xs font-medium transition-colors",
              supervisorTab === "DASHBOARD"
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:text-slate-300",
            )}
          >
            <LayoutDashboard className="w-5 h-5 mb-1" />
            项目看板
          </button>
          <button
            onClick={() => setSupervisorTab("TASKS")}
            className={cn(
              "flex flex-1 flex-col items-center justify-center py-2 rounded-lg text-xs font-medium transition-colors",
              supervisorTab === "TASKS"
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:text-slate-300",
            )}
          >
            <Settings className="w-5 h-5 mb-1" />
            审批派单
          </button>
        </div>
      )}
    </div>
  );
}
