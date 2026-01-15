/**
 * 数据服务 - 使用 localStorage 模拟数据库存储
 */

// 用户接口定义
export interface User {
  id: string;
  username: string;
  password: string;
  role: string;
  createdAt: string;
}

// 资讯接口定义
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
  createdAt: string;
  updatedAt: string;
  // 用于存储上传的图片路径
  localImagePath?: string; // 服务器上的图片存储路径
}

// 联系表单数据接口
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

// 系统配置接口
export interface SystemConfig {
  aiEndpoint: string;
  contactEmail: string;
  siteTitle: string;
  companyDescription: string;
  logoUrl: string;
  companyName: string;
}

/**
 * 用户相关数据操作
 */
export const userService = {
  // 获取所有用户
  getAllUsers: (): User[] => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [
      {
        id: '1',
        username: 'admin',
        password: 'password', // 在实际应用中应该加密存储
        role: 'admin',
        createdAt: '2026-01-01'
      }
    ];
  },

  // 添加用户
  addUser: (user: Omit<User, 'id' | 'createdAt'>): User => {
    const users = userService.getAllUsers();
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
  },

  // 根据用户名获取用户
  getUserByUsername: (username: string): User | null => {
    const users = userService.getAllUsers();
    return users.find(user => user.username === username) || null;
  },

  // 用户登录验证
  authenticate: (username: string, password: string): User | null => {
    const user = userService.getUserByUsername(username);
    if (user && user.password === password) {
      // 存储登录状态
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    }
    return null;
  },

  // 获取当前登录用户
  getCurrentUser: (): User | null => {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
  },

  // 用户登出
  logout: (): void => {
    localStorage.removeItem('currentUser');
  }
};

/**
 * 资讯相关数据操作
 */
export const newsService = {
  // 获取所有资讯
  getAllNews: (): News[] => {
    const news = localStorage.getItem('news');
    if (news) {
      return JSON.parse(news);
    }
    
    // 初始数据
    const initialNews: News[] = [
      {
        id: 1,
        title: "建筑节能改造新技术：如何降低30%能源消耗",
        summary: "随着全球能源危机的加剧，建筑节能改造已成为当务之急。本文介绍了最新的节能技术和实践案例...",
        content: `<h3>一、建筑节能改造的重要性</h3>
          <p>建筑能耗占全球总能耗的30%以上，是能源消耗的主要领域之一。通过节能改造，不仅可以降低建筑运营成本，还可以减少碳排放，保护环境。</p>
          
          <h3>二、最新节能技术介绍</h3>
          <p>1. 高效 HVAC 系统：采用新型压缩机、换热器和智能控制系统，显著提高系统能效。</p>
          <p>2. 智能照明系统：结合传感器和智能控制，实现照明的精准控制和节能。</p>
          <p>3. 可再生能源集成：太阳能、地热能等可再生能源与建筑能源系统的集成应用。</p>
          <p>4. 围护结构优化：通过保温材料、门窗密封等措施，减少建筑冷热损失。</p>`,
        date: "2026-01-13",
        category: "技术前沿",
        tags: ["节能技术", "建筑改造", "能源管理"],
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20green%20building%20with%20solar%20panels%2C%20energy%20efficient%20technology&sign=e727e6b2386e1a665afd8dbd46335ed8",
        views: 1283,
        createdAt: "2026-01-13T00:00:00.000Z",
        updatedAt: "2026-01-13T00:00:00.000Z"
      },
      {
        id: 2,
        title: "山东宜美科成功完成10万平米商业综合体节能改造",
        summary: "近日，山东宜美科团队成功完成了某大型商业综合体的节能改造项目，预计每年可节约电费超过200万元...",
        content: `<h3>项目背景</h3>
          <p>该商业综合体建成于2010年，总建筑面积约10万平方米，包括商场、写字楼、酒店等多种功能。由于建成时间较早，能源系统效率低下，运营成本逐年攀升，亟需进行节能改造。</p>
          
          <h3>改造内容</h3>
          <p>1. HVAC 系统改造：更换高效冷水机组、冷却塔和水泵，优化系统配置和控制策略。</p>
          <p>2. 照明系统更新：将传统灯具更换为 LED 灯具，安装智能照明控制系统。</p>`,
        date: "2026-01-12",
        category: "公司新闻",
        tags: ["项目案例", "节能改造", "商业建筑"],
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Commercial%20building%20complex%20with%20modern%20architecture&sign=a9dcef24eb1d0d822e1bdfa53222e1c5",
        views: 956,
        createdAt: "2026-01-12T00:00:00.000Z",
        updatedAt: "2026-01-12T00:00:00.000Z"
      },
      {
        id: 3,
        title: "热泵技术在北方地区的应用与发展趋势",
        summary: "热泵技术作为一种高效的可再生能源利用方式，在北方地区的供热领域有着广阔的应用前景...",
        content: `<h3>一、热泵技术原理与特点</h3>
          <p>热泵是一种利用低位热源获取高位热能的装置，其工作原理是通过消耗少量的电能，将低温环境中的热量转移到高温环境中。与传统的供热方式相比，热泵具有高效、节能、环保等优点。</p>
          
          <h3>二、热泵技术在北方地区的应用现状</h3>
          <p>近年来，随着国家对清洁能源的推广和政策支持，热泵技术在北方地区的应用日益广泛。</p>`,
        date: "2026-01-11",
        category: "技术前沿",
        tags: ["热泵技术", "可再生能源", "北方供热"],
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Heat%20pump%20system%20installation%20in%20industrial%20setting&sign=2df105c29733d93d7919e12df385f81d",
        views: 723,
        createdAt: "2026-01-11T00:00:00.000Z",
        updatedAt: "2026-01-11T00:00:00.000Z"
      }
    ];
    
    localStorage.setItem('news', JSON.stringify(initialNews));
    return initialNews;
  },

  // 添加资讯
  addNews: (news: Omit<News, 'id' | 'views' | 'createdAt' | 'updatedAt'>): News => {
    const allNews = newsService.getAllNews();
    const newNews: News = {
      ...news,
      id: Date.now(),
      views: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    allNews.unshift(newNews);
    localStorage.setItem('news', JSON.stringify(allNews));
    return newNews;
  },

  // 根据ID获取资讯
  getNewsById: (id: number): News | null => {
    const news = newsService.getAllNews();
    return news.find(item => item.id === id) || null;
  },

  // 更新资讯
  updateNews: (id: number, updatedNews: Partial<News>): News | null => {
    const allNews = newsService.getAllNews();
    const index = allNews.findIndex(item => item.id === id);
    
    if (index !== -1) {
      allNews[index] = {
        ...allNews[index],
        ...updatedNews,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('news', JSON.stringify(allNews));
      return allNews[index];
    }
    
    return null;
  },

  // 删除资讯
  deleteNews: (id: number): boolean => {
    const allNews = newsService.getAllNews();
    const filteredNews = allNews.filter(item => item.id !== id);
    
    if (filteredNews.length !== allNews.length) {
      localStorage.setItem('news', JSON.stringify(filteredNews));
      return true;
    }
    
    return false;
  },

  // 增加资讯阅读量
  incrementViews: (id: number): void => {
    const news = newsService.getNewsById(id);
    if (news) {
      newsService.updateNews(id, { views: news.views + 1 });
    }
  }
};

/**
 * 系统配置相关数据操作
 */
export const configService = {
  // 获取系统配置
  getConfig: (): SystemConfig => {
    const config = localStorage.getItem('systemConfig');
    if (config) {
      return JSON.parse(config);
    }
    
     // 默认配置
     const defaultConfig: SystemConfig = {
       aiEndpoint: "http://144.123.164.190:11434/api/generate",
       contactEmail: "info@yimeike.com",
       siteTitle: "山东宜美科节能服务有限责任公司 - 建筑能源节能专家",
       companyDescription: "山东宜美科节能服务有限责任公司是一家专注于建筑节能改造、绿色建筑咨询、暖通系统优化的高新技术企业，致力于为客户提供全方位的建筑能源节能解决方案。",
       logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Company%20logo%20with%20leaf%20icon%20and%20green%20color%20scheme&sign=1246cd4dbc12f6a307a4d2d480d00ec6",
       companyName: "山东宜美科"
     };
    
    localStorage.setItem('systemConfig', JSON.stringify(defaultConfig));
    return defaultConfig;
  },

  // 更新系统配置
  updateConfig: (newConfig: Partial<SystemConfig>): SystemConfig => {
    const currentConfig = configService.getConfig();
    const updatedConfig = { ...currentConfig, ...newConfig };
    localStorage.setItem('systemConfig', JSON.stringify(updatedConfig));
    return updatedConfig;
  }
};

/**
 * 联系表单数据相关操作
 */
export const contactService = {
  // 获取所有联系表单数据
  getAllContacts: (): ContactFormData[] => {
    const contacts = localStorage.getItem('contacts');
    return contacts ? JSON.parse(contacts) : [];
  },

  // 添加联系表单数据
  addContact: (contact: Omit<ContactFormData, 'id' | 'date'>): ContactFormData => {
    const allContacts = contactService.getAllContacts();
    const newContact: ContactFormData = {
      ...contact,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };
    allContacts.push(newContact);
    localStorage.setItem('contacts', JSON.stringify(allContacts));
    return newContact;
  }
};