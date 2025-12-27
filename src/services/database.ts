import { ref, set, get, push, update, remove, onValue, query, orderByChild, equalTo } from "firebase/database";
import type { DatabaseReference, DataSnapshot } from "firebase/database";
import { db } from "../firebase";
import type { RequestStatus, RequestType, Priority, Department, User } from "../types/request";

// ============= TYPES =============

export interface UserData {
  email?: string;
  displayName?: string;
  createdAt?: number;
  updatedAt: number;
  [key: string]: any;
}

export interface TaskData {
  title: string;
  description?: string;
  status?: 'pending' | 'in-progress' | 'completed';
  priority?: 'low' | 'medium' | 'high';
  dueDate?: number;
  [key: string]: any;
}

export interface Task extends TaskData {
  id: string;
  userId: string;
  createdAt: number;
  updatedAt: number;
}

// Request types
export interface RequestData {
  id: string;
  title: string;
  description: string;
  type: RequestType;
  status: RequestStatus;
  priority: Priority;
  requester: User;
  assignee?: User;
  assignedDepartment: Department;
  createdAt: number;
  updatedAt: number;
  dueDate?: number;
}

export interface CommentData {
  id: string;
  content: string;
  author: User;
  createdAt: number;
}

export interface AttachmentData {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

// ============= USER OPERATIONS =============

/**
 * Tạo hoặc cập nhật user profile
 */
export const createOrUpdateUser = async (userId: string, userData: Partial<UserData>): Promise<boolean> => {
  try {
    const userRef: DatabaseReference = ref(db, `users/${userId}`);
    await set(userRef, {
      ...userData,
      updatedAt: Date.now()
    });
    console.log("User created/updated successfully");
    return true;
  } catch (error) {
    console.error("Error creating/updating user:", error);
    throw error;
  }
};

/**
 * Lấy thông tin user
 */
export const getUser = async (userId: string): Promise<UserData | null> => {
  try {
    const userRef: DatabaseReference = ref(db, `users/${userId}`);
    const snapshot: DataSnapshot = await get(userRef);

    if (snapshot.exists()) {
      return snapshot.val() as UserData;
    } else {
      console.log("No user data found");
      return null;
    }
  } catch (error) {
    console.error("Error getting user:", error);
    throw error;
  }
};

/**
 * Lắng nghe thay đổi user realtime
 */
export const listenToUser = (userId: string, callback: (data: UserData | null) => void): (() => void) => {
  const userRef: DatabaseReference = ref(db, `users/${userId}`);
  return onValue(userRef, (snapshot: DataSnapshot) => {
    const data = snapshot.val() as UserData | null;
    callback(data);
  });
};

// ============= TASK OPERATIONS =============

/**
 * Tạo task mới
 */
export const createTask = async (userId: string, taskData: TaskData): Promise<Task> => {
  try {
    // Tạo task ID tự động
    const tasksRef: DatabaseReference = ref(db, 'tasks');
    const newTaskRef: DatabaseReference = push(tasksRef);
    const taskId = newTaskRef.key;

    if (!taskId) {
      throw new Error("Failed to generate task ID");
    }

    const task: Omit<Task, 'id'> = {
      ...taskData,
      userId,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    // Lưu task
    await set(newTaskRef, task);

    // Tạo index trong userTasks
    const userTaskRef: DatabaseReference = ref(db, `userTasks/${userId}/${taskId}`);
    await set(userTaskRef, true);

    console.log("Task created successfully:", taskId);
    return { ...task, id: taskId } as Task;
  } catch (error) {
    console.error("Error creating task:", error);
    throw error;
  }
};

/**
 * Lấy tất cả tasks của user
 */
export const getUserTasks = async (userId: string): Promise<Task[]> => {
  try {
    const tasksRef: DatabaseReference = ref(db, 'tasks');
    const userTasksQuery = query(tasksRef, orderByChild('userId'), equalTo(userId));
    const snapshot: DataSnapshot = await get(userTasksQuery);

    if (snapshot.exists()) {
      const tasks: Task[] = [];
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        tasks.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
      return tasks;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error getting user tasks:", error);
    throw error;
  }
};

/**
 * Lấy một task cụ thể
 */
export const getTask = async (taskId: string): Promise<Task | null> => {
  try {
    const taskRef: DatabaseReference = ref(db, `tasks/${taskId}`);
    const snapshot: DataSnapshot = await get(taskRef);

    if (snapshot.exists()) {
      const taskData = snapshot.val();
      return { ...taskData, id: taskId } as Task;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error getting task:", error);
    throw error;
  }
};

/**
 * Cập nhật task
 */
export const updateTask = async (taskId: string, updates: Partial<TaskData>): Promise<boolean> => {
  try {
    const taskRef: DatabaseReference = ref(db, `tasks/${taskId}`);
    await update(taskRef, {
      ...updates,
      updatedAt: Date.now()
    });
    console.log("Task updated successfully");
    return true;
  } catch (error) {
    console.error("Error updating task:", error);
    throw error;
  }
};

/**
 * Xóa task
 */
export const deleteTask = async (taskId: string, userId: string): Promise<boolean> => {
  try {
    // Xóa task
    const taskRef: DatabaseReference = ref(db, `tasks/${taskId}`);
    await remove(taskRef);

    // Xóa index trong userTasks
    const userTaskRef: DatabaseReference = ref(db, `userTasks/${userId}/${taskId}`);
    await remove(userTaskRef);

    console.log("Task deleted successfully");
    return true;
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
};

/**
 * Lắng nghe thay đổi tasks của user realtime
 */
export const listenToUserTasks = (userId: string, callback: (tasks: Task[]) => void): (() => void) => {
  const tasksRef: DatabaseReference = ref(db, 'tasks');
  const userTasksQuery = query(tasksRef, orderByChild('userId'), equalTo(userId));

  return onValue(userTasksQuery, (snapshot: DataSnapshot) => {
    const tasks: Task[] = [];
    snapshot.forEach((childSnapshot: DataSnapshot) => {
      tasks.push({
        id: childSnapshot.key as string,
        ...childSnapshot.val()
      });
    });
    callback(tasks);
  });
};

// ============= UTILITY FUNCTIONS =============

/**
 * Kiểm tra kết nối database
 */
export const testConnection = async (): Promise<boolean> => {
  try {
    const testRef: DatabaseReference = ref(db, '.info/connected');
    const snapshot: DataSnapshot = await get(testRef);
    console.log("Database connection:", snapshot.val() ? "Connected" : "Disconnected");
    return snapshot.val() as boolean;
  } catch (error) {
    console.error("Connection test failed:", error);
    return false;
  }
};

// ============= REQUEST OPERATIONS =============

/**
 * Tạo request mới
 */
export const createRequest = async (requestData: Omit<RequestData, 'id' | 'createdAt' | 'updatedAt'>): Promise<RequestData> => {
  try {
    const requestsRef: DatabaseReference = ref(db, 'requests');
    const newRequestRef: DatabaseReference = push(requestsRef);
    const requestId = newRequestRef.key;

    if (!requestId) {
      throw new Error("Failed to generate request ID");
    }

    const request: Omit<RequestData, 'id'> = {
      ...requestData,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    await set(newRequestRef, request);

    console.log("Request created successfully:", requestId);
    return { ...request, id: requestId } as RequestData;
  } catch (error) {
    console.error("Error creating request:", error);
    throw error;
  }
};

/**
 * Lấy một request cụ thể
 */
export const getRequest = async (requestId: string): Promise<RequestData | null> => {
  try {
    const requestRef: DatabaseReference = ref(db, `requests/${requestId}`);
    const snapshot: DataSnapshot = await get(requestRef);

    if (snapshot.exists()) {
      const requestData = snapshot.val();
      return { ...requestData, id: requestId } as RequestData;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error getting request:", error);
    throw error;
  }
};

/**
 * Lấy tất cả requests
 */
export const getAllRequests = async (): Promise<RequestData[]> => {
  try {
    const requestsRef: DatabaseReference = ref(db, 'requests');
    const snapshot: DataSnapshot = await get(requestsRef);

    if (snapshot.exists()) {
      const requests: RequestData[] = [];
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        requests.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
      return requests;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error getting all requests:", error);
    throw error;
  }
};

/**
 * Cập nhật request
 */
export const updateRequestData = async (requestId: string, updates: Partial<Omit<RequestData, 'id' | 'createdAt'>>): Promise<boolean> => {
  try {
    const requestRef: DatabaseReference = ref(db, `requests/${requestId}`);
    await update(requestRef, {
      ...updates,
      updatedAt: Date.now()
    });
    console.log("Request updated successfully");
    return true;
  } catch (error) {
    console.error("Error updating request:", error);
    throw error;
  }
};

/**
 * Xóa request
 */
export const deleteRequestData = async (requestId: string): Promise<boolean> => {
  try {
    // Xóa request
    const requestRef: DatabaseReference = ref(db, `requests/${requestId}`);
    await remove(requestRef);

    // Xóa comments
    const commentsRef: DatabaseReference = ref(db, `requestComments/${requestId}`);
    await remove(commentsRef);

    // Xóa attachments
    const attachmentsRef: DatabaseReference = ref(db, `requestAttachments/${requestId}`);
    await remove(attachmentsRef);

    console.log("Request deleted successfully");
    return true;
  } catch (error) {
    console.error("Error deleting request:", error);
    throw error;
  }
};

/**
 * Lắng nghe thay đổi requests realtime
 */
export const listenToRequests = (callback: (requests: RequestData[]) => void): (() => void) => {
  const requestsRef: DatabaseReference = ref(db, 'requests');

  return onValue(requestsRef, (snapshot: DataSnapshot) => {
    const requests: RequestData[] = [];
    if (snapshot.exists()) {
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        requests.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
    }
    callback(requests);
  });
};

// ============= COMMENT OPERATIONS =============

/**
 * Thêm comment vào request
 */
export const addCommentToRequest = async (requestId: string, commentData: Omit<CommentData, 'id' | 'createdAt'>): Promise<CommentData> => {
  try {
    const commentsRef: DatabaseReference = ref(db, `requestComments/${requestId}`);
    const newCommentRef: DatabaseReference = push(commentsRef);
    const commentId = newCommentRef.key;

    if (!commentId) {
      throw new Error("Failed to generate comment ID");
    }

    const comment: Omit<CommentData, 'id'> = {
      ...commentData,
      createdAt: Date.now()
    };

    await set(newCommentRef, comment);

    console.log("Comment added successfully:", commentId);
    return { ...comment, id: commentId };
  } catch (error) {
    console.error("Error adding comment:", error);
    throw error;
  }
};

/**
 * Lấy tất cả comments của request
 */
export const getRequestComments = async (requestId: string): Promise<CommentData[]> => {
  try {
    const commentsRef: DatabaseReference = ref(db, `requestComments/${requestId}`);
    const snapshot: DataSnapshot = await get(commentsRef);

    if (snapshot.exists()) {
      const comments: CommentData[] = [];
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        comments.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
      return comments.sort((a, b) => a.createdAt - b.createdAt);
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error getting comments:", error);
    throw error;
  }
};

/**
 * Lắng nghe thay đổi comments realtime
 */
export const listenToRequestComments = (requestId: string, callback: (comments: CommentData[]) => void): (() => void) => {
  const commentsRef: DatabaseReference = ref(db, `requestComments/${requestId}`);

  return onValue(commentsRef, (snapshot: DataSnapshot) => {
    const comments: CommentData[] = [];
    if (snapshot.exists()) {
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        comments.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
    }
    callback(comments.sort((a, b) => a.createdAt - b.createdAt));
  });
};

// ============= ATTACHMENT OPERATIONS =============

/**
 * Thêm attachment vào request
 */
export const addAttachmentToRequest = async (requestId: string, attachmentData: Omit<AttachmentData, 'id'>): Promise<AttachmentData> => {
  try {
    const attachmentsRef: DatabaseReference = ref(db, `requestAttachments/${requestId}`);
    const newAttachmentRef: DatabaseReference = push(attachmentsRef);
    const attachmentId = newAttachmentRef.key;

    if (!attachmentId) {
      throw new Error("Failed to generate attachment ID");
    }

    await set(newAttachmentRef, attachmentData);

    console.log("Attachment added successfully:", attachmentId);
    return { ...attachmentData, id: attachmentId };
  } catch (error) {
    console.error("Error adding attachment:", error);
    throw error;
  }
};

/**
 * Lấy tất cả attachments của request
 */
export const getRequestAttachments = async (requestId: string): Promise<AttachmentData[]> => {
  try {
    const attachmentsRef: DatabaseReference = ref(db, `requestAttachments/${requestId}`);
    const snapshot: DataSnapshot = await get(attachmentsRef);

    if (snapshot.exists()) {
      const attachments: AttachmentData[] = [];
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        attachments.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
      return attachments;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error getting attachments:", error);
    throw error;
  }
};

/**
 * Xóa attachment
 */
export const deleteRequestAttachment = async (requestId: string, attachmentId: string): Promise<boolean> => {
  try {
    const attachmentRef: DatabaseReference = ref(db, `requestAttachments/${requestId}/${attachmentId}`);
    await remove(attachmentRef);
    console.log("Attachment deleted successfully");
    return true;
  } catch (error) {
    console.error("Error deleting attachment:", error);
    throw error;
  }
};

// ============= DEPARTMENT OPERATIONS =============

/**
 * Lấy tất cả departments
 */
export const getAllDepartments = async (): Promise<Department[]> => {
  try {
    const departmentsRef: DatabaseReference = ref(db, 'departments');
    const snapshot: DataSnapshot = await get(departmentsRef);

    if (snapshot.exists()) {
      const departments: Department[] = [];
      snapshot.forEach((childSnapshot: DataSnapshot) => {
        departments.push(childSnapshot.val());
      });
      return departments;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error getting departments:", error);
    throw error;
  }
};

/**
 * Tạo hoặc cập nhật department
 */
export const saveDepartment = async (department: Department): Promise<boolean> => {
  try {
    const departmentRef: DatabaseReference = ref(db, `departments/${department.id}`);
    await set(departmentRef, department);
    console.log("Department saved successfully");
    return true;
  } catch (error) {
    console.error("Error saving department:", error);
    throw error;
  }
};

/**
 * Xóa department
 */
export const deleteDepartmentData = async (departmentId: string): Promise<boolean> => {
  try {
    const departmentRef: DatabaseReference = ref(db, `departments/${departmentId}`);
    await remove(departmentRef);
    console.log("Department deleted successfully");
    return true;
  } catch (error) {
    console.error("Error deleting department:", error);
    throw error;
  }
};
