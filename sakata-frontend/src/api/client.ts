import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface UserData {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  company?: string;
  phone?: string;
  role: string;
  is_active: boolean;
  created_at?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: UserData;
}

export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  image_url?: string;
  date: string;
}

export interface VegetableCategory {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface FlowerCategory {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface GrowingArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
}

export interface ChatResponse {
  reply: string;
  suggestions?: string[];
}

export const authAPI = {
  register: (data: { first_name: string; last_name: string; email: string; password: string; company?: string; phone?: string }) =>
    api.post<AuthResponse>('/api/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/api/auth/login', data),
  getMe: () => api.get<UserData>('/api/auth/me'),
};

export const newsAPI = {
  getAll: () => api.get<NewsArticle[]>('/api/news/'),
  getBySlug: (slug: string) => api.get<NewsArticle>(`/api/news/${slug}`),
};

export const servicesAPI = {
  getVegetables: () => api.get<VegetableCategory[]>('/api/services/vegetables'),
  getFlowers: () => api.get<FlowerCategory[]>('/api/services/flowers'),
  getGrowingInfo: () => api.get<GrowingArticle[]>('/api/services/growing-info'),
};

export const contactAPI = {
  submit: (data: { name: string; email: string; phone?: string; subject: string; message: string }) =>
    api.post('/api/contact/', data),
};

export const chatbotAPI = {
  sendMessage: (message: string) =>
    api.post<ChatResponse>('/api/chatbot/', { message }),
};

export default api;
