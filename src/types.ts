export type TaskStatus =
  | "PENDING_REVIEW" // 待审核
  | "PENDING_SCHEDULE" // 待排班
  | "IN_PROGRESS" // 施工中
  | "PENDING_INSPECTION" // 待验收
  | "COMPLETED" // 已完成
  | "CANCELLED" // 已取消
  | "REJECTED"; // 已打回

export type TaskType = "搭设" | "修改" | "拆除" | "加固" | "安全检查";
export type LoadRequirement = "轻型" | "中型" | "重型";

export const PRESET_USERS: User[] = [
  { id: "U1", name: "张建国", role: "APPLICANT", department: "设备部" },
  { id: "U2", name: "李强", role: "APPLICANT", department: "防腐班" },
  { id: "U3", name: "刘师傅班组", role: "FOREMAN" },
  { id: "U4", name: "王师傅班组", role: "FOREMAN" },
  { id: "U5", name: "赵主管", role: "SUPERVISOR", department: "工程部" },
  { id: "U6", name: "项目大屏", role: "VIEWER" },
];

export interface Task {
  id: string;
  type: TaskType;
  location: string;
  loadRequirement: LoadRequirement;
  expectedDate: string;
  description: string;
  status: TaskStatus;
  applicantName: string;
  assignedForeman?: string;
  photos?: string[];
  createdAt: string;
  qrCodeId?: string;
  workersCount?: number;
  timeSlot?: "MORNING" | "AFTERNOON";
}

export type Role = "VIEWER" | "APPLICANT" | "SUPERVISOR" | "FOREMAN";

export interface User {
  id: string;
  name: string;
  role: Role;
  department?: string;
}
