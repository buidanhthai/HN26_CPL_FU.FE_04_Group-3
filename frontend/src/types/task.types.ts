export interface Task {
  id: number;
  bookingId?: number;
  spaceAssetId?: number;
  roomNumber?: string;
  bookingCode?: string;
  taskCategory: string;
  taskDescription?: string;
  requiredStaffCount: number;
  assignedStaffCount: number;
  taskStatus: 'Unassigned' | 'In_Progress' | 'Completed';
  priority: 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
  deadline?: string;
  createdAt: string;
  assignedStaff?: {
    id: number;
    fullName: string;
    avatarUrl?: string;
  };
  taskLogs?: Array<{
    id: number;
    userFullName: string;
    actionDescription: string;
    timestamp: string;
  }>;
  isCustomerRequest?: boolean;
  customerRequestType?: 'SERVICE' | 'INCIDENT';
  customerName?: string;
}

export interface TaskLog {
  id: number;
  userFullName: string;
  actionDescription: string;
  timestamp: string;
}

export interface CreateTaskRequest {
  bookingId?: number;
  spaceAssetId?: number;
  taskCategory: string;
  taskDescription?: string;
  requiredStaffCount: number;
  priority?: 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
  deadline?: string;
}

export interface CompleteTaskRequest {
  completionNote?: string;
  evidenceImageUrl?: string;
}
