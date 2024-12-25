import axios, { AxiosInstance } from 'axios';
import { AuthResponse, ApiResponse, Campaign, Subscriber, MailingList, Template } from '../types';

class ApiService {
  private api: AxiosInstance;
  private baseURL: string;

  constructor() {
    // Default to Laravel backend, can be switched to NestJS
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
    
    this.api = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    // Add auth token to requests
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Switch between Laravel and NestJS backends
  switchBackend(backend: 'laravel' | 'nestjs') {
    const urls = {
      laravel: 'http://localhost:8000/api',
      nestjs: 'http://localhost:3001',
    };
    
    this.baseURL = urls[backend];
    this.api.defaults.baseURL = this.baseURL;
  }

  // Auth methods
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post('/auth/login', { email, password });
    return response.data;
  }

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post('/auth/register', { name, email, password });
    return response.data;
  }

  async logout(): Promise<void> {
    await this.api.post('/auth/logout');
  }

  // Campaign methods
  async getCampaigns(): Promise<ApiResponse<Campaign[]>> {
    const response = await this.api.get('/campaigns');
    return response.data;
  }

  async getCampaign(id: number): Promise<ApiResponse<Campaign>> {
    const response = await this.api.get(`/campaigns/${id}`);
    return response.data;
  }

  async createCampaign(data: Partial<Campaign>): Promise<ApiResponse<Campaign>> {
    const response = await this.api.post('/campaigns', data);
    return response.data;
  }

  async updateCampaign(id: number, data: Partial<Campaign>): Promise<ApiResponse<Campaign>> {
    const response = await this.api.put(`/campaigns/${id}`, data);
    return response.data;
  }

  async deleteCampaign(id: number): Promise<ApiResponse<void>> {
    const response = await this.api.delete(`/campaigns/${id}`);
    return response.data;
  }

  async sendCampaign(id: number): Promise<ApiResponse<Campaign>> {
    const response = await this.api.post(`/campaigns/${id}/send`);
    return response.data;
  }

  // Subscriber methods
  async getSubscribers(params?: { status?: string; search?: string; page?: number }): Promise<ApiResponse<Subscriber[]>> {
    const response = await this.api.get('/subscribers', { params });
    return response.data;
  }

  async getSubscriber(id: number): Promise<ApiResponse<Subscriber>> {
    const response = await this.api.get(`/subscribers/${id}`);
    return response.data;
  }

  async createSubscriber(data: Partial<Subscriber>): Promise<ApiResponse<Subscriber>> {
    const response = await this.api.post('/subscribers', data);
    return response.data;
  }

  async updateSubscriber(id: number, data: Partial<Subscriber>): Promise<ApiResponse<Subscriber>> {
    const response = await this.api.put(`/subscribers/${id}`, data);
    return response.data;
  }

  async deleteSubscriber(id: number): Promise<ApiResponse<void>> {
    const response = await this.api.delete(`/subscribers/${id}`);
    return response.data;
  }

  async unsubscribeSubscriber(id: number): Promise<ApiResponse<Subscriber>> {
    const response = await this.api.post(`/subscribers/${id}/unsubscribe`);
    return response.data;
  }

  // Mailing List methods
  async getMailingLists(): Promise<ApiResponse<MailingList[]>> {
    const response = await this.api.get('/mailing-lists');
    return response.data;
  }

  async getMailingList(id: number): Promise<ApiResponse<MailingList>> {
    const response = await this.api.get(`/mailing-lists/${id}`);
    return response.data;
  }

  async createMailingList(data: Partial<MailingList>): Promise<ApiResponse<MailingList>> {
    const response = await this.api.post('/mailing-lists', data);
    return response.data;
  }

  async updateMailingList(id: number, data: Partial<MailingList>): Promise<ApiResponse<MailingList>> {
    const response = await this.api.put(`/mailing-lists/${id}`, data);
    return response.data;
  }

  async deleteMailingList(id: number): Promise<ApiResponse<void>> {
    const response = await this.api.delete(`/mailing-lists/${id}`);
    return response.data;
  }

  // Template methods
  async getTemplates(includePublic?: boolean): Promise<ApiResponse<Template[]>> {
    const params = includePublic ? { include_public: 'true' } : {};
    const response = await this.api.get('/templates', { params });
    return response.data;
  }

  async getTemplate(id: number): Promise<ApiResponse<Template>> {
    const response = await this.api.get(`/templates/${id}`);
    return response.data;
  }

  async createTemplate(data: Partial<Template>): Promise<ApiResponse<Template>> {
    const response = await this.api.post('/templates', data);
    return response.data;
  }

  async updateTemplate(id: number, data: Partial<Template>): Promise<ApiResponse<Template>> {
    const response = await this.api.put(`/templates/${id}`, data);
    return response.data;
  }

  async deleteTemplate(id: number): Promise<ApiResponse<void>> {
    const response = await this.api.delete(`/templates/${id}`);
    return response.data;
  }

  async duplicateTemplate(id: number, name?: string): Promise<ApiResponse<Template>> {
    const response = await this.api.post(`/templates/${id}/duplicate`, { name });
    return response.data;
  }

  // Dashboard stats
  async getDashboardStats(): Promise<ApiResponse<any>> {
    const response = await this.api.get('/dashboard/stats');
    return response.data;
  }
}

export const apiService = new ApiService();