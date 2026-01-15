import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";

interface NavbarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";

// 导航菜单数据
const navItems = [
  { label: "首页", path: "/" },
  { label: "关于我们", path: "/about" },
  { label: "核心业务", path: "/services" },
  { label: "技术实力", path: "/technologies" },
  { label: "成功案例", path: "/cases" },
  { label: "每日资讯", path: "/news" },
  { label: "联系我们", path: "/contact" }
];

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const { isAuthenticated, config } = useContext(AuthContext);
  
  // 监听滚动事件，改变导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 关闭移动菜单
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // 判断当前是否为活动路径
  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white bg-opacity-95 shadow-md backdrop-blur-sm py-3" 
        : "bg-transparent py-5"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
           {/* Logo - 根据登录状态决定跳转目标 */}
          <Link 
            to={isAuthenticated ? "/admin" : "/"} 
            className="flex items-center space-x-2" 
            onClick={closeMobileMenu}
          >
             {config.logoUrl ? (
               <img 
                 src={config.logoUrl} 
                 alt={config.companyName} 
                 className="w-10 h-10 rounded-lg object-contain"
               />
             ) : (
               <div className="w-10 h-10 bg-[#1A5653] rounded-lg flex items-center justify-center">
                 <i className="fa-solid fa-leaf text-white text-xl"></i>
               </div>
             )}
            <span className={`text-xl font-bold ${scrolled ? "text-[#1A5653]" : "text-white"}`}>
                {config?.companyName || "山东宜美科"}
              </span>
          </Link>
          
          {/* 桌面端导航菜单 */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`font-medium transition-colors duration-300 ${
                  isActivePath(item.path)
                    ? scrolled 
                      ? "text-[#1A5653] font-semibold" 
                      : "text-[#34D399] font-semibold"
                    : scrolled 
                      ? "text-gray-700 hover:text-[#1A5653]" 
                      : "text-white hover:text-[#34D399]"
                }`}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
             ))}
             
             {/* 主题切换按钮 */}
             <button
               onClick={toggleTheme}
               className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                 scrolled 
                   ? "bg-gray-100 text-gray-700 hover:bg-gray-200" 
                   : "bg-white bg-opacity-20 text-white hover:bg-opacity-30"
               }`}
               aria-label="切换主题"
             >
               {theme === "light" ? (
                 <i className="fa-solid fa-moon"></i>
               ) : (
                 <i className="fa-solid fa-sun"></i>
               )}
             </button>
             
             {/* 管理员入口 */}
             {isAuthenticated && (
               <Link
                 to="/admin"
                 className="ml-4 bg-gray-200 hover:bg-gray-300 text-[#1A5653] font-medium px-4 py-2 rounded-full transition-all duration-300"
                 onClick={closeMobileMenu}
               >
                 管理后台
               </Link>
             )}
             
             {/* 联系按钮 */}
             <Link
               to="/contact"
               className="ml-4 bg-[#34D399] hover:bg-[#2DD192] text-[#1A5653] font-medium px-5 py-2 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
               onClick={closeMobileMenu}
             >
               立即咨询
             </Link>
          </nav>
          
          {/* 移动端菜单按钮 */}
          <div className="flex items-center md:hidden space-x-4">
            {/* 主题切换按钮 */}
            <button
              onClick={toggleTheme}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                scrolled 
                  ? "bg-gray-100 text-gray-700" 
                  : "bg-white bg-opacity-20 text-white"
              }`}
              aria-label="切换主题"
            >
              {theme === "light" ? (
                <i className="fa-solid fa-moon"></i>
              ) : (
                <i className="fa-solid fa-sun"></i>
              )}
            </button>
            
            {/* 菜单按钮 */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                scrolled 
                  ? "bg-gray-100 text-gray-700" 
                  : "bg-white bg-opacity-20 text-white"
              }`}
              aria-label="打开菜单"
            >
              <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* 移动端菜单 */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0,
          height: mobileMenuOpen ? "auto" : 0
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-white shadow-lg"
      >
        <div className="container mx-auto px-4 py-4">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`font-medium transition-colors duration-300 py-2 ${
                  isActivePath(item.path)
                    ? "text-[#1A5653] font-semibold"
                    : "text-gray-700 hover:text-[#1A5653]"
                }`}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
             ))}
             
             {/* 移动端管理员入口 */}
             {isAuthenticated && (
               <Link
                 to="/admin"
                 className="bg-gray-200 hover:bg-gray-300 text-[#1A5653] font-medium px-5 py-3 rounded-full transition-all duration-300 text-center shadow-md"
                 onClick={closeMobileMenu}
               >
                 管理后台
               </Link>
             )}
             
             {/* 移动端联系按钮 */}
             <Link
               to="/contact"
               className={`bg-[#34D399] hover:bg-[#2DD192] text-[#1A5653] font-medium px-5 py-3 rounded-full transition-all duration-300 text-center shadow-md ${isAuthenticated ? 'mt-4' : ''}`}
               onClick={closeMobileMenu}
             >
               立即咨询
             </Link>
          </nav>
        </div>
      </motion.div>
    </header>
  );
}