export interface Student {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  grade: string;
  country: string;
  applicationStatus: ApplicationStatus;
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
  metadata?: {
    loginCount: number;
    totalSessionTime: number; // in minutes
    documentUploads: number;
    aiQuestionsAsked: number;
    profileCompleteness: number; // percentage
  };
}

export type ApplicationStatus =
  | 'Exploring'
  | 'Shortlisting'
  | 'Applying'
  | 'Submitted';

export interface Interaction {
  id: string;
  studentId: string;
  type: InteractionType;
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export type InteractionType =
  | 'login'
  | 'logout'
  | 'ai_question'
  | 'document_upload'
  | 'profile_update'
  | 'page_view'
  | 'feature_usage';

export interface Communication {
  id: string;
  studentId: string;
  type: CommunicationType;
  direction: 'inbound' | 'outbound';
  subject?: string;
  content: string;
  timestamp: Date;
  createdBy?: string; // staff member who initiated
  metadata?: {
    emailId?: string;
    phoneNumber?: string;
    platform?: string;
  };
}

export type CommunicationType =
  | 'email'
  | 'sms'
  | 'phone_call'
  | 'in_app_message';

export interface InternalNote {
  id: string;
  studentId: string;
  content: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
  priority?: 'low' | 'medium' | 'high';
}

export interface Task {
  id: string;
  studentId: string;
  title: string;
  description?: string;
  type: TaskType;
  status: TaskStatus;
  assignedTo: string;
  dueDate?: Date;
  createdAt: Date;
  completedAt?: Date;
}

export type TaskType =
  | 'follow_up_call'
  | 'send_email'
  | 'document_review'
  | 'meeting_scheduled'
  | 'general';

export type TaskStatus =
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'overdue';

export interface StudentFilter {
  search?: string;
  applicationStatus?: ApplicationStatus[];
  country?: string[];
  grade?: string[];
  lastActiveDays?: number;
  hasRecentCommunication?: boolean;
  priority?: 'high' | 'medium' | 'low';
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number; // active in last 7 days
  byStatus: Record<ApplicationStatus, number>;
  recentInteractions: number; // last 24 hours
  pendingTasks: number;
  overdueTaske: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}