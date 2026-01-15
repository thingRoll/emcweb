import { Link } from "react-router-dom";

// 页脚链接数据
const footerLinks = {
  company: [
    { label: "关于我们", path: "/about" },
    { label: "团队介绍", path: "/about#team" },
    { label: "发展历程", path: "/about#timeline" },
    { label: "资质证书", path: "/about#certifications" }
  ],
  services: [
    { label: "低碳零碳技术服务", path: "/services#low-carbon" },
    { label: "高效建筑能源系统", path: "/services#energy-systems" },
    { label: "建筑能源环境调适", path: "/services#environment" },
    { label: "服务流程", path: "/services#process" }
  ],
  technologies: [
    { label: "城区智能降碳", path: "/technologies#smart-carbon" },
    { label: "热泵+能源系统", path: "/technologies#heat-pump" },
    { label: "智慧能碳云平台", path: "/technologies#smart-platform" },
    { label: "技术优势", path: "/technologies#advantages" }
  ],
  resources: [
    { label: "每日资讯", path: "/news" },
    { label: "成功案例", path: "/cases" },
    { label: "常见问题", path: "/contact#faq" },
    { label: "下载中心", path: "/downloads" }
  ]
};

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
                <img 
                  src={config.logoUrl} 
                  alt={config.companyName} 
                  className="w-10 h-10 rounded-lg object-contain bg-white p-1"
                />
              ) : (
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <i className="fa-solid fa-leaf text-[#1A5653] text-xl"></i>
                </div>
              )}
                <span className="text-xl font-bold">{config?.companyName || "山东宜美科"}</span>
            </div>
             <p className="text-gray-300 mb-6">
               {config.companyDescription}
             </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-colors duration-300">
                <i className="fa-weixin"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-colors duration-300">
                <i className="fa-weibo"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-colors duration-300">
                <i className="fa-linkedin"></i>
              </a>
            </div>
          </div>
          
          {/* 公司链接 */}
          <div>
            <h3 className="text-lg font-bold mb-6">关于公司</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#34D399] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* 服务链接 */}
          <div>
            <h3 className="text-lg font-bold mb-6">我们的服务</h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#34D399] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* 资源链接 */}
          <div>
            <h3 className="text-lg font-bold mb-6">资源中心</h3>
            <ul className="space-y-4">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#34D399] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* 联系信息 */}
        <div className="border-t border-white border-opacity-20 pt-8 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <p className="text-gray-300">山东省济南市高新区舜华路1号齐鲁软件园</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <i className="fa-solid fa-phone"></i>
              </div>
              <p className="text-gray-300">0531-88888888</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <p className="text-gray-300">info@yimeike.com</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <i className="fa-solid fa-clock"></i>
              </div>
              <p className="text-gray-300">周一至周五 9:00-17:30</p>
            </div>
          </div>
        </div>
        
        {/* 版权信息 */}
        <div className="border-t border-white border-opacity-20 pt-6 text-center text-gray-400 text-sm">
          <p>© 2026 山东宜美科节能服务有限责任公司 版权所有 鲁ICP备XXXXXXXX号</p>
          <p className="mt-2">本网站支持IPv6访问 | 网站地图 | 隐私政策 | 服务条款</p>
        </div>
      </div>
    </footer>
  );
}