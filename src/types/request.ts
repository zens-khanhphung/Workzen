export type RequestStatus = 'received' | 'in-progress' | 'waiting' | 'completed';
export type RequestType = 'bug' | 'support' | 'improvement' | 'deployment';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  department: Department;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: Date;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface WorkRequest {
  id: string;
  title: string;
  description: string;
  type: RequestType;
  status: RequestStatus;
  priority: Priority;
  requester: User;
  assignee?: User;
  assignedDepartment: Department;
  comments: Comment[];
  attachments: Attachment[];
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
}

export interface RequestStats {
  total: number;
  received: number;
  inProgress: number;
  waiting: number;
  completed: number;
  avgResolutionTime: number; // in hours
}
