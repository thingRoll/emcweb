import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { NewsPreview } from "@/components/NewsPreview";
import { ServiceCard } from "@/components/ServiceCard";
import { TechCard } from "@/components/TechCard";
import { CaseCard } from "@/components/CaseCard";
import { Link } from "react-router-dom";

// 模拟数据
const latestNews = [
  {
    id: 1,
    title: "建筑节能改造新技术：如何降低30%能源消耗",
    summary: "随着全球能源危机的加剧，建筑节能改造已成为当务之急。本文介绍了最新的节能技术和实践案例...",
    date: "2026-01-13",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20green%20building%20with%20solar%20panels%2C%20energy%20efficient%20technology&sign=e727e6b2386e1a665afd8dbd46335ed8"
  },
  {
    id: 2,
    title: "山东宜美科成功完成10万平米商业综合体节能改造",
    summary: "近日，山东宜美科团队成功完成了某大型商业综合体的节能改造项目，预计每年可节约电费超过200万元...",
    date: "2026-01-12",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Commercial%20building%20complex%20with%20modern%20architecture&sign=a9dcef24eb1d0d822e1bdfa53222e1c5"
  },
  {
    id: 3,
    title: "热泵技术在北方地区的应用与发展趋势",
    summary: "热泵技术作为一种高效的可再生能源利用方式，在北方地区的供热领域有着广阔的应用前景...",
    date: "2026-01-11",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Heat%20pump%20system%20installation%20in%20industrial%20setting&sign=2df105c29733d93d7919e12df385f81d"
  }
];

const services = [
  {
    id: 1,
    title: "低碳战略规划咨询",
    description: "提供全方位的低碳园区规划、区域能源规划设计和建筑环境优化方案",
    icon: "fa-lightbulb"
  },
  {
    id: 2,
    title: "高效建筑能源系统",
    description: "专注于\"热泵+\"可再生能源设计建设、高效机房设计和建筑能效提升",
    icon: "fa-solar-system"
  },
  {
    id: 3,
    title: "能源环境调适运营",
    description: "提供机电系统深度调适、智慧能碳云平台和能效托管运营服务",
    icon: "fa-chart-line"
  }
];

const technologies = [
  {
    id: 1,
    title: "城区智能降碳",
    description: "利用先进的智能技术实现城区碳排放的精准监测和有效降低"
  },
  {
    id: 2,
    title: "高效\"热泵+\"能源系统",
    description: "集成多种能源形式，提供高效、稳定的供热制冷解决方案"
  },
  {
    id: 3,
    title: "建筑能源环境全过程调适",
    description: "从设计到运营的全生命周期能源环境优化和调适服务"
  },
  {
    id: 4,
    title: "智慧能碳一体化云平台",
    description: "整合能源管理和碳排放监测的智能化平台，实现数据驱动的决策"
  }
];

const cases = [
  {
    id: 1,
    title: "某政府办公大楼节能改造",
    category: "公共建筑",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Government%20office%20building%20with%20energy%20efficient%20design&sign=318ef253ac202a2305320a9a7b5983d4"
  },
  {
    id: 2,
    title: "大型商业综合体能源系统优化",
    category: "商业建筑",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Modern%20shopping%20mall%20with%20sustainable%20features&sign=75aa8abbfbc4356dbad2af02c36a2819"
  },
  {
    id: 3,
    title: "工业园区能源中心建设",
    category: "工业建筑",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Industrial%20park%20energy%20center%20with%20renewable%20technologies&sign=ebc62a610d4de57bbd8020ad9379efa9"
  }
];

export default function Home() {
  const [visibleSections, setVisibleSections] = useState({
    services: false,
    technologies: false,
    cases: false,
    news: false
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = ["services", "technologies", "cases", "news"];
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A5653] to-[#2563EB] opacity-90 z-10"></div>
        
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20sustainable%20building%20with%20green%20technology%20elements&sign=596e82c071b34e781a0dea628fd2fa18')"
          }}
        ></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              推动建筑低碳转型，<br />
              <span className="text-[#34D399]">引领绿色智慧未来</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
              山东宜美科 - 专业的建筑能源节能整体解决方案提供商，为您的建筑注入可持续发展的新活力。
            </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/services" className="w-full sm:w-auto">
                  <Button 
                    className="bg-[#34D399] hover:bg-[#2DD192] text-[#1A5653] font-medium px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 w-full"
                  >
                    了解我们的服务
                  </Button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button 
                    className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-medium px-8 py-3 rounded-full shadow-lg transition-all duration-300 w-full"
                  >
                    联系咨询
                  </Button>
                </Link>
              </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <a href="#services" className="text-white">
            <i className="fa-solid fa-chevron-down text-2xl"></i>
          </a>
        </motion.div>
      </section>

      {/* 我们的服务 */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">我们的核心业务</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              山东宜美科专注于低碳战略规划咨询、一站式综合能源设计、建设数智化调适节能运营三大核心业务，为客户提供全方位的建筑能源节能解决方案。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={visibleSections.services ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
          
            <div className="text-center mt-12">
              <Link to="/services">
                <Button className="bg-[#1A5653] hover:bg-[#154744] text-white font-medium px-6 py-2 rounded-full transition-all duration-300">
                  查看全部服务 <i className="fa-solid fa-arrow-right ml-2"></i>
                </Button>
              </Link>
            </div>
        </div>
      </section>

      {/* 技术实力 */}
      <section id="technologies" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">核心技术</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们拥有多项自主研发的核心技术，为建筑能源节能领域提供前沿的技术支持和解决方案。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 20 }}
                animate={visibleSections.technologies ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <TechCard tech={tech} />
              </motion.div>
            ))}
          </div>
          
            <div className="text-center mt-12">
              <Link to="/technologies">
                <Button className="bg-[#1A5653] hover:bg-[#154744] text-white font-medium px-6 py-2 rounded-full transition-all duration-300">
                  了解更多技术 <i className="fa-solid fa-arrow-right ml-2"></i>
                </Button>
              </Link>
            </div>
        </div>
      </section>

      {/* 成功案例 */}
      <section id="cases" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">成功案例</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们已成功为众多客户提供了建筑能源节能解决方案，帮助他们实现了节能减排目标，降低了运营成本。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cases.map((caseItem, index) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={visibleSections.cases ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <CaseCard case={caseItem} />
              </motion.div>
            ))}
          </div>
          
            <div className="text-center mt-12">
              <Link to="/cases">
                <Button className="bg-[#1A5653] hover:bg-[#154744] text-white font-medium px-6 py-2 rounded-full transition-all duration-300">
                  浏览所有案例 <i className="fa-solid fa-arrow-right ml-2"></i>
                </Button>
              </Link>
            </div>
        </div>
      </section>

      {/* 每日资讯 */}
      <section id="news" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">每日资讯</h2>
              <div className="w-20 h-1 bg-[#34D399] mb-6"></div>
            </div>
            <div className="flex items-center">
              <span className="text-sm bg-[#34D399] text-[#1A5653] font-medium px-3 py-1 rounded-full mr-2">
                每日更新
              </span>
              <span className="text-gray-500 text-sm">
                发布于 {new Date().toLocaleDateString('zh-CN')}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={visibleSections.news ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <NewsPreview news={news} />
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/news">
              <Button className="bg-[#1A5653] hover:bg-[#154744] text-white font-medium px-6 py-2 rounded-full transition-all duration-300">
                查看更多资讯 <i className="fa-solid fa-arrow-right ml-2"></i>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 联系咨询 */}
      <section className="py-20 bg-[#1A5653] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">让我们一起共创绿色未来</h2>
            <p className="text-xl mb-10 text-gray-100">
              无论您是工厂业主、地产开发商还是政府部门，我们都能为您提供量身定制的建筑能源节能解决方案。
            </p>
              <Link to="/contact">
                <Button className="bg-[#34D399] hover:bg-[#2DD192] text-[#1A5653] font-medium px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg">
                  立即联系咨询
                </Button>
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}