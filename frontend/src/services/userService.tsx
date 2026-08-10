import api from './api';

export interface UserManagementDto {
  id: number;
  fullName: string;
  email: string;
  role: 'ADMIN' | 'STAFF' | 'USER';
  phoneNumber?: string;
  createdAt: string;
}

export const userService = {
  getUsers: async (params?: { search?: string; role?: string }): Promise<UserManagementDto[]> => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  updateUserRole: async (id: number, role: 'ADMIN' | 'STAFF' | 'USER'): Promise<{ message: string; userId: number; role: string }> => {
    const response = await api.put(`/users/${id}/role`, { role });
    return response.data;
  }
};
