import { createRequest, saveDepartment } from './database';
import { departments, mockRequests } from '../data/mockData';
import type { RequestData } from './database';

/**
 * Seed departments vào Firebase
 */
export const seedDepartments = async (): Promise<void> => {
  console.log('🌱 Seeding departments...');

  try {
    for (const dept of departments) {
      await saveDepartment(dept);
      console.log(`✅ Seeded department: ${dept.name}`);
    }
    console.log('✅ All departments seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding departments:', error);
    throw error;
  }
};

/**
 * Seed requests vào Firebase
 */
export const seedRequests = async (): Promise<void> => {
  console.log('🌱 Seeding requests...');

  try {
    for (const request of mockRequests) {
      // Convert WorkRequest to RequestData format
      const requestData: Omit<RequestData, 'id' | 'createdAt' | 'updatedAt'> = {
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

      await createRequest(requestData);
      console.log(`✅ Seeded request: ${request.id} - ${request.title}`);
    }
    console.log('✅ All requests seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding requests:', error);
    throw error;
  }
};

/**
 * Seed tất cả mock data vào Firebase
 */
export const seedAllData = async (): Promise<void> => {
  console.log('🚀 Starting to seed all data to Firebase...\n');

  try {
    await seedDepartments();
    console.log('');
    await seedRequests();
    console.log('\n🎉 All data seeded successfully!');
  } catch (error) {
    console.error('\n❌ Failed to seed data:', error);
    throw error;
  }
};

/**
 * Kiểm tra xem Firebase đã có data chưa
 */
export const checkIfDataExists = async (): Promise<boolean> => {
  try {
    const { getAllRequests } = await import('./database');
    const requests = await getAllRequests();
    return requests.length > 0;
  } catch (error) {
    console.error('Error checking data:', error);
    return false;
  }
};
