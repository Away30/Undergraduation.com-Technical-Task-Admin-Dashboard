import { config } from './config';
import {
  Student,
  Interaction,
  Communication,
  InternalNote,
  Task,
  DashboardStats,
  ApiResponse,
  PaginatedResponse,
  StudentFilter,
  PaginationParams
} from '../../shared/types';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Students API
  async getStudents(
    filters?: StudentFilter,
    pagination?: PaginationParams
  ): Promise<ApiResponse<PaginatedResponse<Student>>> {
    const params = new URLSearchParams();

    if (filters?.search) params.append('search', filters.search);
    if (filters?.applicationStatus) {
      filters.applicationStatus.forEach(status => params.append('applicationStatus', status));
    }
    if (filters?.country) {
      filters.country.forEach(country => params.append('country', country));
    }
    if (filters?.grade) {
      filters.grade.forEach(grade => params.append('grade', grade));
    }
    if (filters?.lastActiveDays) params.append('lastActiveDays', filters.lastActiveDays.toString());

    if (pagination?.page) params.append('page', pagination.page.toString());
    if (pagination?.limit) params.append('limit', pagination.limit.toString());
    if (pagination?.sortBy) params.append('sortBy', pagination.sortBy);
    if (pagination?.sortOrder) params.append('sortOrder', pagination.sortOrder);

    const queryString = params.toString();
    const endpoint = `/students${queryString ? `?${queryString}` : ''}`;

    return this.request<PaginatedResponse<Student>>(endpoint);
  }

  async getStudent(id: string): Promise<ApiResponse<Student>> {
    return this.request<Student>(`/students/${id}`);
  }

  async updateStudent(id: string, updates: Partial<Student>): Promise<ApiResponse<void>> {
    return this.request<void>(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Interactions API
  async getStudentInteractions(studentId: string): Promise<ApiResponse<Interaction[]>> {
    return this.request<Interaction[]>(`/interactions/${studentId}`);
  }

  async addInteraction(interaction: Omit<Interaction, 'id'>): Promise<ApiResponse<{ id: string }>> {
    return this.request<{ id: string }>('/interactions', {
      method: 'POST',
      body: JSON.stringify(interaction),
    });
  }

  // Communications API
  async getStudentCommunications(studentId: string): Promise<ApiResponse<Communication[]>> {
    return this.request<Communication[]>(`/communications/${studentId}`);
  }

  async addCommunication(communication: Omit<Communication, 'id'>): Promise<ApiResponse<{ id: string }>> {
    return this.request<{ id: string }>('/communications', {
      method: 'POST',
      body: JSON.stringify(communication),
    });
  }

  async triggerEmail(data: {
    studentId: string;
    subject: string;
    content: string;
    type?: string;
  }): Promise<ApiResponse<{ id: string; mockSent: boolean }>> {
    return this.request<{ id: string; mockSent: boolean }>('/communications/trigger-email', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Notes API
  async getStudentNotes(studentId: string): Promise<ApiResponse<InternalNote[]>> {
    return this.request<InternalNote[]>(`/notes/${studentId}`);
  }

  async addNote(note: Omit<InternalNote, 'id'>): Promise<ApiResponse<{ id: string }>> {
    return this.request<{ id: string }>('/notes', {
      method: 'POST',
      body: JSON.stringify(note),
    });
  }

  async updateNote(id: string, updates: Partial<InternalNote>): Promise<ApiResponse<void>> {
    return this.request<void>(`/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteNote(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/notes/${id}`, {
      method: 'DELETE',
    });
  }

  // Tasks API
  async getStudentTasks(studentId: string): Promise<ApiResponse<Task[]>> {
    return this.request<Task[]>(`/tasks/${studentId}`);
  }

  async createTask(task: Omit<Task, 'id'>): Promise<ApiResponse<{ id: string }>> {
    return this.request<{ id: string }>('/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    });
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<ApiResponse<void>> {
    return this.request<void>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Dashboard API
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    return this.request<DashboardStats>('/dashboard/stats');
  }

  // Seed API (for development)
  async seedFullData(studentCount: number = 50): Promise<ApiResponse<{ totalRecords: number; studentCount: number }>> {
    return this.request<{ totalRecords: number; studentCount: number }>('/seed/full', {
      method: 'POST',
      body: JSON.stringify({ studentCount }),
    });
  }
}

export const apiClient = new ApiClient(config.apiBaseUrl);