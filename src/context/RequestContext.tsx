import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Department, WorkRequest } from '../types/request';
import {
  listenToRequests,
  createRequest,
  updateRequestData,
  deleteRequestData,
  getAllDepartments,
  saveDepartment,
  deleteDepartmentData,
  getRequestComments,
  getRequestAttachments
} from '../services/database';
import type { RequestData, CommentData, AttachmentData } from '../services/database';
import { seedAllData, checkIfDataExists } from '../services/seedData';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  isRead: boolean;
  createdAt: Date;
  requestId?: string;
}

interface RequestContextType {
  requests: WorkRequest[];
  departments: Department[];
  notifications: Notification[];
  loading: boolean;
  addRequest: (request: Omit<WorkRequest, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments'>) => Promise<void>;
  updateRequest: (id: string, updates: Partial<WorkRequest>) => Promise<void>;
  deleteRequest: (id: string) => Promise<void>;
  addDepartment: (department: Department) => Promise<void>;
  deleteDepartment: (id: string) => Promise<void>;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationsCount: number;
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

const initialNotifications: Notification[] = [
  {
    id: 'n1',
    title: 'Yêu cầu mới được tạo',
    message: 'REQ-005: Lỗi hiển thị báo cáo doanh thu tháng đã được tạo với độ ưu tiên Khẩn cấp',
    type: 'warning',
    isRead: false,
    createdAt: new Date('2024-01-15T11:00:00'),
    requestId: 'REQ-005',
  },
  {
    id: 'n2',
    title: 'Yêu cầu đã hoàn thành',
    message: 'REQ-004: Triển khai hệ thống backup mới đã được hoàn thành bởi Nguyễn Văn An',
    type: 'success',
    isRead: false,
    createdAt: new Date('2024-01-14T18:00:00'),
    requestId: 'REQ-004',
  },
  {
    id: 'n3',
    title: 'Có comment mới',
    message: 'REQ-001: Nguyễn Văn An đã comment về tiến độ xử lý',
    type: 'info',
    isRead: false,
    createdAt: new Date('2024-01-15T10:30:00'),
    requestId: 'REQ-001',
  },
];

/**
 * Convert Firebase RequestData to WorkRequest
 */
const convertToWorkRequest = (data: RequestData): WorkRequest => {
  return {
    ...data,
    createdAt: new Date(data.createdAt),
    updatedAt: new Date(data.updatedAt),
    dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    comments: [], // Will be loaded separately when viewing details
    attachments: [], // Will be loaded separately when viewing details
  };
};

/**
 * Convert WorkRequest to Firebase RequestData
 */
const convertToRequestData = (request: Omit<WorkRequest, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments'>): Omit<RequestData, 'id' | 'createdAt' | 'updatedAt'> => {
  return {
    title: request.title,
    description: request.description,
    type: request.type,
    status: request.status,
    priority: request.priority,
    requester: request.requester,
    assignee: request.assignee,
    assignedDepartment: request.assignedDepartment,
    dueDate: request.dueDate?.getTime(),
  };
};

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<WorkRequest[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [loading, setLoading] = useState(true);

  // Initialize Firebase data and setup realtime listeners
  useEffect(() => {
    let unsubscribeRequests: (() => void) | undefined;

    const initializeData = async () => {
      try {
        // Check if data exists, if not seed it
        const hasData = await checkIfDataExists();
        if (!hasData) {
          console.log('📦 No data found in Firebase, seeding mock data...');
          await seedAllData();
        }

        // Load departments
        const depts = await getAllDepartments();
        setDepartments(depts);

        // Subscribe to requests realtime updates
        unsubscribeRequests = listenToRequests((firebaseRequests) => {
          const convertedRequests = firebaseRequests.map(convertToWorkRequest);
          setRequests(convertedRequests);
          setLoading(false);
        });
      } catch (error) {
        console.error('Error initializing data:', error);
        setLoading(false);
      }
    };

    initializeData();

    // Cleanup subscription on unmount
    return () => {
      if (unsubscribeRequests) {
        unsubscribeRequests();
      }
    };
  }, []);

  const addRequest = useCallback(async (request: Omit<WorkRequest, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments'>) => {
    try {
      const requestData = convertToRequestData(request);
      const created = await createRequest(requestData);

      // Add notification
      setNotifications(prev => [{
        id: `n-${Date.now()}`,
        title: 'Yêu cầu mới được tạo',
        message: `${created.id}: ${created.title} đã được gửi đến ${created.assignedDepartment.name}`,
        type: 'info',
        isRead: false,
        createdAt: new Date(),
        requestId: created.id,
      }, ...prev]);

      // Realtime listener will update requests automatically
    } catch (error) {
      console.error('Error adding request:', error);
      throw error;
    }
  }, []);

  const updateRequest = useCallback(async (id: string, updates: Partial<WorkRequest>) => {
    try {
      // Create a clean object for Firebase updates
      const firebaseUpdates: any = {};

      // Copy allowed fields
      if (updates.title !== undefined) firebaseUpdates.title = updates.title;
      if (updates.description !== undefined) firebaseUpdates.description = updates.description;
      if (updates.type !== undefined) firebaseUpdates.type = updates.type;
      if (updates.status !== undefined) firebaseUpdates.status = updates.status;
      if (updates.priority !== undefined) firebaseUpdates.priority = updates.priority;
      if (updates.requester !== undefined) firebaseUpdates.requester = updates.requester;
      if (updates.assignee !== undefined) firebaseUpdates.assignee = updates.assignee;
      if (updates.assignedDepartment !== undefined) firebaseUpdates.assignedDepartment = updates.assignedDepartment;
      if (updates.dueDate !== undefined) firebaseUpdates.dueDate = updates.dueDate?.getTime();

      await updateRequestData(id, firebaseUpdates);
      // Realtime listener will update requests automatically
    } catch (error) {
      console.error('Error updating request:', error);
      throw error;
    }
  }, []);

  const deleteRequest = useCallback(async (id: string) => {
    try {
      await deleteRequestData(id);
      // Realtime listener will update requests automatically
    } catch (error) {
      console.error('Error deleting request:', error);
      throw error;
    }
  }, []);

  const addDepartment = useCallback(async (department: Department) => {
    try {
      await saveDepartment(department);
      setDepartments(prev => [...prev, department]);
    } catch (error) {
      console.error('Error adding department:', error);
      throw error;
    }
  }, []);

  const deleteDepartment = useCallback(async (id: string) => {
    try {
      await deleteDepartmentData(id);
      setDepartments(prev => prev.filter(dept => dept.id !== id));
    } catch (error) {
      console.error('Error deleting department:', error);
      throw error;
    }
  }, []);

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);

  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  return (
    <RequestContext.Provider value={{
      requests,
      departments,
      notifications,
      loading,
      addRequest,
      updateRequest,
      deleteRequest,
      addDepartment,
      deleteDepartment,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      unreadNotificationsCount,
    }}>
      {children}
    </RequestContext.Provider>
  );
}

export function useRequestContext() {
  const context = useContext(RequestContext);
  if (context === undefined) {
    throw new Error('useRequestContext must be used within a RequestProvider');
  }
  return context;
}

// Export helper functions for loading comments and attachments separately
export const loadRequestComments = async (requestId: string): Promise<CommentData[]> => {
  return await getRequestComments(requestId);
};

export const loadRequestAttachments = async (requestId: string): Promise<AttachmentData[]> => {
  return await getRequestAttachments(requestId);
};
