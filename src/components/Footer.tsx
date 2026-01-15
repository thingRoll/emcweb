import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";

export default function Footer() {
  const { config } = useContext(AuthContext);

  return (
    <footer className="bg-[#1A5653] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* 公司简介 */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              {config.logoUrl ? (
                <img src={config.logoUrl} alt="Logo" className="w-8 h-8 rounded bg-white object-contain"/>
              ) : (
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                  <i className="fa-solid fa-leaf text-white text-sm"></i>
                </div>
              )}
              <span className="text-xl font-bold">{config.companyName || "山东宜美科"}</span>
            </div>
            <p className="text-gray-300 mb-6">
              {config.companyDescription || "山东宜美科节能服务有限责任公司是一家专注于建筑节能改造、绿色建筑咨询、暖通系统优化的高新技术企业。"}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-colors duration-300">
                <i className="fa-brands fa-weixin"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-colors duration-300">
                <i className="fa-brands fa-weibo"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-colors duration-300">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="text-lg font-bold mb-6">快速链接</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">首页</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">关于我们</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">核心业务</Link></li>
              <li><Link to="/technologies" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">技术实力</Link></li>
              <li><Link to="/cases" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">成功案例</Link></li>
              <li><Link to="/news" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">每日资讯</Link></li>
            </ul>
          </div>

          {/* 核心服务 */}
          <div>
            <h3 className="text-lg font-bold mb-6">核心服务</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">建筑节能改造</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">绿色建筑咨询</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">暖通系统优化</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">能效托管运营</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300">合同能源管理</Link></li>
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h3 className="text-lg font-bold mb-6">联系方式</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="fa-solid fa-location-dot mt-1.5 mr-3 text-[#34D399]"></i>
                <span className="text-gray-300">{config.contactAddress || "山东省济南市高新区..."}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-phone mr-3 text-[#34D399]"></i>
                <span className="text-gray-300">{config.contactPhone || "0531-88888888"}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-envelope mr-3 text-[#34D399]"></i>
                <span className="text-gray-300">{config.contactEmail || "info@yimeike.com"}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-clock mr-3 text-[#34D399]"></i>
                <span className="text-gray-300">周一至周五 9:00-17:30</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} {config.companyName || "山东宜美科节能服务有限责任公司"}. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-300">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors duration-300">服务条款</a>
            <a href="#" className="hover:text-white transition-colors duration-300">网站地图</a>
          </div>
        </div>
      </div>
    </footer>
  );
}