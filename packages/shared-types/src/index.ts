// ============ 用户与角色 ============
export enum UserRole {
  NORMAL = 'normal',       // 普通用户
  STAFF = 'staff',         // 员工（律师/客服）
  MANAGER = 'manager',     // 部门经理
  BOSS = 'boss',           // 老板
}

export interface User {
  id: string;
  phone: string;
  realName?: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

// ============ 咨询会话 ============
export enum ConsultationStatus {
  AI_CHATTING = 'ai_chatting',
  WAITING_MANUAL = 'waiting_manual',
  MANUAL_SERVING = 'manual_serving',
  CLOSED = 'closed',
}

export interface Consultation {
  id: string;
  userId: string;
  status: ConsultationStatus;
  tags: string[];
  aiSummary?: string;
  score?: number;          // AI 评分 0-100
  priority?: number;       // 优先级
  createdAt: string;
  updatedAt: string;
}

// ============ 消息 ============
export enum MessageRole {
  USER = 'user',
  AI = 'ai',
  STAFF = 'staff',
  SYSTEM = 'system',
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  FILE = 'file',
  SYSTEM = 'system',
}

export interface Message {
  id: string;
  consultationId: string;
  role: MessageRole;
  type: MessageType;
  content: string;
  attachments?: Attachment[];
  createdAt: string;
}

// ============ 附件 ============
export interface Attachment {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  url: string;
}

// ============ 客户线索 ============
export enum LeadSource {
  SOCIAL_MEDIA = 'social_media',
  MANUAL_TRANSFER = 'manual_transfer',
  APP_REGISTER = 'app_register',
}

export enum LeadUrgency {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

export interface Lead {
  id: string;
  source: LeadSource;
  platform?: string;
  name?: string;
  phone?: string;
  description: string;
  urgency: LeadUrgency;
  score: number;
  tags: string[];
  assignedTo?: string;
  createdAt: string;
}

// ============ API 通用响应 ============
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
