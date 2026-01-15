import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthContext, AuthContextType } from "./contexts/authContext";
import { userService, configService } from "./services/dataService";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Technologies from "./pages/Technologies";
import Cases from "./pages/Cases";
import News from "./pages/News";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

// 定义应用类型
type AppProps = {};

const App: React.FC<AppProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [config, setConfig] = useState(configService.getConfig());

  // 初始化用户登录状态
  useEffect(() => {
    const currentUser = userService.getCurrentUser();
    if (currentUser) {
      setIsAuthenticated(true);
      setUserRole(currentUser.role);
    }
  }, []);

  // 处理用户登出
  const logout = () => {
    userService.logout();
    setIsAuthenticated(false);
    setUserRole(null);
  };

  // 更新系统配置
  const updateConfig = (newConfig: Partial<typeof config>) => {
    const updatedConfig = configService.updateConfig(newConfig);
    setConfig(updatedConfig);
  };

  // AuthContext值
  const authContextValue: AuthContextType = {
    isAuthenticated,
    setIsAuthenticated,
    logout,
    userRole,
    setUserRole,
    config,
    updateConfig
  };

  // 普通页面布局组件
  const PublicLayout = ({ children }: { children: React.ReactNode }) => (
    <>
      <Navbar 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />
      <main className="flex-grow">{children}</main>
      <Footer />
    </>
  );

  // 认证页面布局组件
  const AuthLayout = ({ children }: { children: React.ReactNode }) => (
    <main className="flex-grow min-h-screen">{children}</main>
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* 普通页面路由 - 使用公共布局 */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
          <Route path="/technologies" element={<PublicLayout><Technologies /></PublicLayout>} />
          <Route path="/cases" element={<PublicLayout><Cases /></PublicLayout>} />
          <Route path="/news" element={<PublicLayout><News /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          
          {/* 认证相关页面路由 - 使用认证布局，不显示导航栏和页脚 */}
          <Route path="/admin/login" element={<AuthLayout><AdminLogin /></AuthLayout>} />
          <Route path="/admin" element={<AuthLayout><AdminDashboard /></AuthLayout>} />
        </Routes>
      </div>
    </AuthContext.Provider>
  );
};

export default App;