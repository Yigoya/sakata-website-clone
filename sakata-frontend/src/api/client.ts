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

// Content Types
export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  cta_text: string;
  cta_link: string;
  image_url: string;
  order: number;
  is_active: boolean;
}

export interface AboutSection {
  id: number;
  heading: string;
  subheading: string;
  description: string;
  cta_text: string;
  cta_link: string;
  is_active: boolean;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
  is_active: boolean;
}

export interface Partner {
  id: number;
  name: string;
  logo_url: string;
  website?: string;
  order: number;
  is_active: boolean;
}

export interface VegetableSeed {
  id: number;
  name: string;
  category: string;
  image_url: string;
  description?: string;
  order: number;
  is_active: boolean;
}

export interface FlowerSeed {
  id: number;
  name: string;
  category: string;
  image_url: string;
  description?: string;
  order: number;
  is_active: boolean;
}

export interface GrowingGuide {
  id: number;
  title: string;
  category: string;
  image_url: string;
  excerpt?: string;
  content: string;
  author?: string;
  read_time?: string;
  is_active: boolean;
}

export interface Distributor {
  id: number;
  name: string;
  region: string;
  type: string;
  contact_person?: string;
  phone?: string;
  email?: string;
  address?: string;
  is_active: boolean;
}

// Public Content API
export const contentAPI = {
  getHeroSlides: () => api.get<HeroSlide[]>('/api/content/hero-slides'),
  getAbout: () => api.get<AboutSection>('/api/content/about'),
  getFeatures: () => api.get<Feature[]>('/api/content/features'),
  getPartners: () => api.get<Partner[]>('/api/content/partners'),
  getVegetableSeeds: () => api.get<VegetableSeed[]>('/api/content/vegetable-seeds'),
  getFlowerSeeds: () => api.get<FlowerSeed[]>('/api/content/flower-seeds'),
  getGrowingGuides: () => api.get<GrowingGuide[]>('/api/content/growing-guides'),
  getGrowingGuidesByCategory: (category: string) => api.get<GrowingGuide[]>(`/api/content/growing-guides/category/${category}`),
  getDistributors: () => api.get<Distributor[]>('/api/content/distributors'),
  getDistributorsByType: (type: string) => api.get<Distributor[]>(`/api/content/distributors/type/${type}`),
};

// Admin Content API
export const adminContentAPI = {
  // Hero Slides
  getHeroSlides: () => api.get<HeroSlide[]>('/api/admin/content/hero-slides'),
  createHeroSlide: (data: Omit<HeroSlide, 'id'>) => api.post<HeroSlide>('/api/admin/content/hero-slides', data),
  updateHeroSlide: (id: number, data: Partial<HeroSlide>) => api.put<HeroSlide>(`/api/admin/content/hero-slides/${id}`, data),
  deleteHeroSlide: (id: number) => api.delete(`/api/admin/content/hero-slides/${id}`),
  
  // About Section
  getAbout: () => api.get<AboutSection>('/api/admin/content/about'),
  updateAbout: (id: number, data: Partial<AboutSection>) => api.put<AboutSection>(`/api/admin/content/about/${id}`, data),
  
  // Features
  getFeatures: () => api.get<Feature[]>('/api/admin/content/features'),
  createFeature: (data: Omit<Feature, 'id'>) => api.post<Feature>('/api/admin/content/features', data),
  updateFeature: (id: number, data: Partial<Feature>) => api.put<Feature>(`/api/admin/content/features/${id}`, data),
  deleteFeature: (id: number) => api.delete(`/api/admin/content/features/${id}`),
  
  // Partners
  getPartners: () => api.get<Partner[]>('/api/admin/content/partners'),
  createPartner: (data: Omit<Partner, 'id'>) => api.post<Partner>('/api/admin/content/partners', data),
  updatePartner: (id: number, data: Partial<Partner>) => api.put<Partner>(`/api/admin/content/partners/${id}`, data),
  deletePartner: (id: number) => api.delete(`/api/admin/content/partners/${id}`),
};

// Admin Seeds & Guides API
export const adminSeedsAPI = {
  // Vegetable Seeds
  getVegetableSeeds: () => api.get<VegetableSeed[]>('/api/admin/vegetable-seeds'),
  createVegetableSeed: (data: Omit<VegetableSeed, 'id' | 'created_at'>) => api.post<VegetableSeed>('/api/admin/vegetable-seeds', data),
  updateVegetableSeed: (id: number, data: Partial<VegetableSeed>) => api.put<VegetableSeed>(`/api/admin/vegetable-seeds/${id}`, data),
  deleteVegetableSeed: (id: number) => api.delete(`/api/admin/vegetable-seeds/${id}`),
  
  // Flower Seeds
  getFlowerSeeds: () => api.get<FlowerSeed[]>('/api/admin/flower-seeds'),
  createFlowerSeed: (data: Omit<FlowerSeed, 'id' | 'created_at'>) => api.post<FlowerSeed>('/api/admin/flower-seeds', data),
  updateFlowerSeed: (id: number, data: Partial<FlowerSeed>) => api.put<FlowerSeed>(`/api/admin/flower-seeds/${id}`, data),
  deleteFlowerSeed: (id: number) => api.delete(`/api/admin/flower-seeds/${id}`),
  
  // Growing Guides
  getGrowingGuides: () => api.get<GrowingGuide[]>('/api/admin/growing-guides'),
  createGrowingGuide: (data: Omit<GrowingGuide, 'id' | 'created_at' | 'updated_at'>) => api.post<GrowingGuide>('/api/admin/growing-guides', data),
  updateGrowingGuide: (id: number, data: Partial<GrowingGuide>) => api.put<GrowingGuide>(`/api/admin/growing-guides/${id}`, data),
  deleteGrowingGuide: (id: number) => api.delete(`/api/admin/growing-guides/${id}`),
  
  // Distributors
  getDistributors: () => api.get<Distributor[]>('/api/admin/distributors'),
  createDistributor: (data: Omit<Distributor, 'id' | 'created_at'>) => api.post<Distributor>('/api/admin/distributors', data),
  updateDistributor: (id: number, data: Partial<Distributor>) => api.put<Distributor>(`/api/admin/distributors/${id}`, data),
  deleteDistributor: (id: number) => api.delete(`/api/admin/distributors/${id}`),
};

// Admin News API
export const adminNewsAPI = {
  getAll: () => api.get<NewsArticle[]>('/api/news/'),
  create: (data: Omit<NewsArticle, 'id' | 'created_at'>) => api.post<NewsArticle>('/api/news/', data),
  update: (id: number, data: Partial<NewsArticle>) => api.put<NewsArticle>(`/api/news/${id}`, data),
  delete: (id: number) => api.delete(`/api/news/${id}`),
};

export default api;
