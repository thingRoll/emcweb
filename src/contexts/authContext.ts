import { createContext } from "react";
import { SystemConfig } from "@/services/dataService";

export interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  logout: () => void;
  userRole: string | null;
  setUserRole: (role: string | null) => void;
  config: SystemConfig;
  updateConfig: (newConfig: Partial<SystemConfig>) => void;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: (value: boolean) => {},
  logout: () => {},
  userRole: null,
  setUserRole: (role: string | null) => {},
  config: {
    aiEndpoint: "http://144.123.164.190:11434/api/generate",
    contactEmail: "info@yimeike.com",
    siteTitle: "山东宜美科节能服务有限责任公司 - 建筑能源节能专家",
    companyDescription: "山东宜美科节能服务有限责任公司是一家专注于建筑节能改造、绿色建筑咨询、暖通系统优化的高新技术企业，致力于为客户提供全方位的建筑能源节能解决方案。",
    logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Company%20logo%20with%20leaf%20icon%20and%20green%20color%20scheme&sign=1246cd4dbc12f6a307a4d2d480d00ec6",
    companyName: "山东宜美科"
  },
  updateConfig: (newConfig: Partial<SystemConfig>) => {},
});