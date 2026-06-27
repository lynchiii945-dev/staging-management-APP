import React, { useState } from "react";
import { User, PRESET_USERS } from "../types";
import { cn } from "../lib/utils";
import {
  HardHat,
  ClipboardList,
  Settings,
  BarChart3,
  Users,
  ChevronRight,
} from "lucide-react";

export default function LoginView({
  onLogin,
}: {
  onLogin: (user: User) => void;
}) {
  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      {/* Header Background */}
      <div className="bg-slate-900 text-white p-8 pb-16 rounded-b-[2.5rem] shadow-lg shrink-0 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-500/20 rounded-full -ml-10 -mb-10 blur-2xl"></div>

        <div className="relative z-10 flex flex-col items-center text-center mt-4">
          <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md mb-4 shadow-xl border border-white/10">
            <HardHat className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-black mb-2">脚手架任务协同系统</h1>
          <p className="text-slate-300 text-sm">请选择您的身份进入系统</p>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 -mt-8 pb-8 relative z-20">
        <div className="bg-white p-2 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-2">
          <div className="p-3">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-3">
              <Settings className="w-4 h-4 text-blue-500" /> 管理层
            </h2>
            <div className="space-y-2">
              {PRESET_USERS.filter((u) => u.role === "SUPERVISOR").map(
                (user) => (
                  <button
                    key={user.id}
                    onClick={() => onLogin(user)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                        主
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm">
                          {user.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {user.department} | 全局审批与统筹
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="h-px bg-slate-100 mx-4"></div>

          <div className="p-3">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-3">
              <ClipboardList className="w-4 h-4 text-orange-500" /> 申请单位
            </h2>
            <div className="space-y-2">
              {PRESET_USERS.filter((u) => u.role === "APPLICANT").map(
                (user) => (
                  <button
                    key={user.id}
                    onClick={() => onLogin(user)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-sm">
                        申
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm">
                          {user.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {user.department} | 需求提报与验收
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="h-px bg-slate-100 mx-4"></div>

          <div className="p-3">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-purple-500" /> 施工班组
            </h2>
            <div className="space-y-2">
              {PRESET_USERS.filter((u) => u.role === "FOREMAN").map((user) => (
                <button
                  key={user.id}
                  onClick={() => onLogin(user)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm">
                      工
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 text-sm">
                        {user.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        现场搭设与拍照打卡
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-100 mx-4"></div>

          <div className="p-3">
            <div className="space-y-2">
              {PRESET_USERS.filter((u) => u.role === "VIEWER").map((user) => (
                <button
                  key={user.id}
                  onClick={() => onLogin(user)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{user.name}</div>
                      <div className="text-xs text-slate-400">只读访问</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
