import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { userService, configService, User, SystemConfig } from '../services/dataService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
  config: SystemConfig;
  updateConfig: (newConfig: Partial<SystemConfig>) => Promise<void>;
}

const defaultConfig: SystemConfig = {
  companyName: '加载中...',
  siteTitle: '',
  logoUrl: '',
  companyDescription: '',
  contactEmail: '',
  contactPhone: '',
  contactAddress: '',
  aiEndpoint: '',
  aiModel: '',
  aiApiKey: '',
  requestHeaders: '',
  generatePrompt: '',
  optimizePrompt: ''
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: () => {},
  logout: () => {},
  config: defaultConfig,
  updateConfig: async () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [config, setConfig] = useState<SystemConfig>(defaultConfig);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化：从后端加载配置
  useEffect(() => {
    const initData = async () => {
      // 1. 恢复用户
      const currentUser = userService.getCurrentUser();
      if (currentUser) setUser(currentUser);
      
      // 2. 从后端获取配置
      try {
        const serverConfig = await configService.getConfig();
        setConfig(serverConfig);
      } catch (error) {
        console.error("配置加载失败");
      } finally {
        setIsLoading(false);
      }
    };

    initData();
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    userService.logout();
  };

  const updateConfig = async (newConfig: Partial<SystemConfig>) => {
    // 1. 提交给后端保存
    const updated = await configService.updateConfig(newConfig);
    // 2. 更新本地状态 (确保前台页面立即刷新)
    setConfig(prev => ({ ...prev, ...updated }));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, config, updateConfig }}>
      {children}
    </AuthContext.Provider>
  );
};