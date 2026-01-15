import axios from 'axios';

// 后端 API 地址，确保端口与 server.js 一致
const API_URL = 'http://localhost:5000/api';

// 获取认证 Header
const getAuthHeader = () => {
  const userStr = localStorage.getItem('currentUser');
  if (userStr) {
    const user = JSON.parse(userStr);
    return { Authorization: `Bearer ${user.token}` };
  }
  return {};
};

// --- 接口定义 ---
export interface User {
  id: string;
  username: string;
  password?: string;
  role: string;
  createdAt: string;
  token?: string;
}

export interface News {
  id: number;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
  imageUrl: string;
  views: number;
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
  localImagePath?: string;
}

export interface ContactFormData {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
}

// 包含所有字段的完整配置接口
export interface SystemConfig {
  companyName: string;
  siteTitle: string;
  logoUrl: string;
  companyDescription: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  aiEndpoint: string;
  aiModel: string;
  aiApiKey: string;
  requestHeaders: string;
  generatePrompt: string;
  optimizePrompt: string;
}

// --- 服务实现 ---

export const userService = {
  authenticate: async (username: string, password: string): Promise<User | null> => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { username, password });
      const user = response.data;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    } catch (error) {
      console.error('Login failed', error);
      return null;
    }
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  logout: (): void => {
    localStorage.removeItem('currentUser');
  },
  
  // 占位函数，实际由后端处理
  getAllUsers: () => [],
  addUser: (user: any) => user,
  getUserByUsername: (username: string) => null
};

export const newsService = {
  getAllNews: async (): Promise<News[]> => {
    try {
      const response = await axios.get(`${API_URL}/news`);
      return response.data;
    } catch (error) {
      console.error('获取资讯失败:', error);
      return [];
    }
  },

  addNews: async (news: Omit<News, 'id' | 'views' | 'createdAt' | 'updatedAt'>): Promise<News> => {
    const response = await axios.post(`${API_URL}/news`, news, { headers: getAuthHeader() });
    return response.data;
  },

  getNewsById: async (id: number): Promise<News | null> => {
    // 简单实现：重新获取列表并查找。生产环境建议增加单独的 getById API。
    const all = await newsService.getAllNews();
    return all.find(n => n.id === id) || null;
  },

  updateNews: async (id: number, updatedNews: Partial<News>): Promise<News | null> => {
    const response = await axios.put(`${API_URL}/news/${id}`, updatedNews, { headers: getAuthHeader() });
    return response.data;
  },

  deleteNews: async (id: number): Promise<boolean> => {
    try {
      await axios.delete(`${API_URL}/news/${id}`, { headers: getAuthHeader() });
      return true;
    } catch (e) {
      return false;
    }
  },

  incrementViews: async (id: number): Promise<void> => {
    await axios.post(`${API_URL}/news/${id}/view`);
  },
  
  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await axios.post(`${API_URL}/upload`, formData, {
      headers: { ...getAuthHeader(), 'Content-Type': 'multipart/form-data' }
    });
    return response.data.url;
  },

  // 关键：调用后端 AI 代理接口
  generateContent: async (prompt: string): Promise<string> => {
    const res = await axios.post(`${API_URL}/ai/proxy`, { prompt }, { headers: getAuthHeader() });
    return res.data.content;
  }
};

export const configService = {
  getConfig: async (): Promise<SystemConfig> => {
    try {
      const response = await axios.get(`${API_URL}/config`);
      // 确保返回的数据包含所有字段，防止 undefined
      return {
        companyName: response.data.companyName || "山东宜美科",
        siteTitle: response.data.siteTitle || "山东宜美科节能服务",
        logoUrl: response.data.logoUrl || "",
        companyDescription: response.data.companyDescription || "",
        contactEmail: response.data.contactEmail || "",
        contactPhone: response.data.contactPhone || "",
        contactAddress: response.data.contactAddress || "",
        aiEndpoint: response.data.aiEndpoint || "http://127.0.0.1:11434/api/generate",
        aiModel: response.data.aiModel || "qwen3-energy:latest",
        aiApiKey: response.data.aiApiKey || "",
        requestHeaders: response.data.requestHeaders || "",
        generatePrompt: response.data.generatePrompt || "",
        optimizePrompt: response.data.optimizePrompt || ""
      };
    } catch (e) {
      console.error('获取配置失败，使用默认值', e);
      return {
        companyName: "山东宜美科",
        siteTitle: "山东宜美科节能服务",
        logoUrl: "", companyDescription: "", contactEmail: "", contactPhone: "", contactAddress: "",
        aiEndpoint: "", aiModel: "", aiApiKey: "", requestHeaders: "", generatePrompt: "", optimizePrompt: ""
      };
    }
  },

  updateConfig: async (newConfig: Partial<SystemConfig>): Promise<SystemConfig> => {
    const response = await axios.put(`${API_URL}/config`, newConfig, { headers: getAuthHeader() });
    return response.data;
  }
};

export const contactService = {
  getAllContacts: async (): Promise<ContactFormData[]> => {
    try {
      const response = await axios.get(`${API_URL}/contacts`, { headers: getAuthHeader() });
      return response.data;
    } catch (e) {
      return [];
    }
  },

  addContact: async (contact: Omit<ContactFormData, 'id' | 'date'>): Promise<ContactFormData> => {
    const response = await axios.post(`${API_URL}/contacts`, contact);
    return response.data;
  }
};