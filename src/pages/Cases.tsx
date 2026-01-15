import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/Card";
import { CaseFilter } from "@/components/CaseFilter";
import { CaseDetailModal } from "@/components/CaseDetailModal";

// 案例数据
const casesData = [
  {
    id: 1,
    title: "某政府办公大楼节能改造",
    category: "公共建筑",
    description: "对一座10万平方米的政府办公大楼进行全面的节能改造，包括 HVAC 系统优化、照明系统改造、围护结构保温等方面。改造后，建筑能耗降低了35%，年节约电费超过150万元。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Government%20office%20building%20with%20energy%20efficient%20design&sign=318ef253ac202a2305320a9a7b5983d4",
    results: {
      energyReduction: 35,
      costSavings: 150,
      carbonReduction: 200
    },
    technologies: ["高效 HVAC 系统", "智能照明控制", "围护结构保温", "能源管理系统"]
  },
  {
    id: 2,
    title: "大型商业综合体能源系统优化",
    category: "商业建筑",
    description: "对一座20万平方米的商业综合体的能源系统进行全面优化，包括冷热源系统改造、输配系统优化、末端设备升级等。优化后，系统能效提升了40%，年节约能源成本超过300万元。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Modern%20shopping%20mall%20with%20sustainable%20features&sign=75aa8abbfbc4356dbad2af02c36a2819",
    results: {
      energyReduction: 40,
      costSavings: 300,
      carbonReduction: 400
    },
    technologies: ["高效冷热源系统", "智能输配系统", "节能末端设备", "能源管理平台"]
  },
  {
    id: 3,
    title: "工业园区能源中心建设",
    category: "工业建筑",
    description: "为某工业园区建设一座高效的能源中心，集成了太阳能、地热能、生物质能等多种可再生能源，为园区内的企业提供集中供热、供冷和供电服务。能源中心投产后，园区整体能耗降低了30%，可再生能源使用率达到了50%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Industrial%20park%20energy%20center%20with%20renewable%20technologies&sign=ebc62a610d4de57bbd8020ad9379efa9",
    results: {
      energyReduction: 30,
      costSavings: 500,
      carbonReduction: 600
    },
    technologies: ["可再生能源集成", "分布式能源系统", "能源互联网", "智能调度系统"]
  },
  {
    id: 4,
    title: "医院建筑能源系统改造",
    category: "公共建筑",
    description: "对一座5万平方米的医院建筑进行能源系统改造，重点优化了空调系统、热水系统和照明系统。改造后，建筑能耗降低了25%，同时提高了室内环境质量和系统运行可靠性。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Hospital%20building%20with%20energy%20efficient%20systems&sign=851e4705b8df329f4a8d39fbdaf3c059",
    results: {
      energyReduction: 25,
      costSavings: 100,
      carbonReduction: 150
    },
    technologies: ["高效空调系统", "太阳能热水系统", "智能照明控制", "能源管理系统"]
  },
  {
    id: 5,
    title: "数据中心节能优化",
    category: "工业建筑",
    description: "对一座大型数据中心的冷却系统进行节能优化，采用了新型冷却技术和智能控制策略。优化后，数据中心 PUE 值从1.8降低到1.3，年节约电费超过200万元。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Data%20center%20with%20energy%20efficient%20cooling%20systems&sign=7227e36b3f20bd577e6477c10494a90f",
    results: {
      energyReduction: 28,
      costSavings: 200,
      carbonReduction: 250
    },
    technologies: ["高效冷却系统", "智能控制系统", "余热回收利用", "能源管理平台"]
  },
  {
    id: 6,
    title: "酒店建筑能源系统升级",
    category: "商业建筑",
    description: "对一座五星级酒店的能源系统进行全面升级，包括 HVAC 系统改造、热水系统优化、照明系统更新等。升级后，酒店能耗降低了32%，同时提升了客人的舒适度和满意度。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Luxury%20hotel%20with%20energy%20efficient%20features&sign=f8fbb457a4223e8ebb7d048ac231c98b",
    results: {
      energyReduction: 32,
      costSavings: 180,
      carbonReduction: 220
    },
    technologies: ["高效 HVAC 系统", "太阳能热水系统", "智能照明控制", "能源管理系统"]
  }
];

// 案例类别
const categories = ["全部", "公共建筑", "商业建筑", "工业建筑"];

export default function Cases() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [filteredCases, setFilteredCases] = useState(casesData);
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // 过滤案例
  useEffect(() => {
    if (selectedCategory === "全部") {
      setFilteredCases(casesData);
    } else {
      setFilteredCases(casesData.filter(caseItem => caseItem.category === selectedCategory));
    }
  }, [selectedCategory]);

  // 打开案例详情
  const openCaseDetail = (caseItem: any) => {
    setSelectedCase(caseItem);
    setModalOpen(true);
  };
  
  // 处理查看详情按钮点击
  const handleViewDetail = (e: React.MouseEvent, caseItem: any) => {
    e.preventDefault();
    e.stopPropagation();
    openCaseDetail(caseItem);
  };

  return (
    <div className="w-full">
      {/* 页面标题 */}
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">成功案例</h1>
          <p className="text-xl text-gray-100">建筑能源节能的实践与成果</p>
        </div>
      </section>

      {/* 案例筛选 */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <CaseFilter 
            categories={categories} 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
        </div>
      </section>

      {/* 案例列表 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A5653] mb-4">
              {selectedCategory === "全部" ? "全部案例" : selectedCategory}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们已成功为众多客户提供了建筑能源节能解决方案，帮助他们实现了节能减排目标，降低了运营成本。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseItem, index) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -5, 
                  transition: { duration: 0.2 }
                }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => openCaseDetail(caseItem)}
              >
                <div className="h-56 overflow-hidden">
                  <img 
                    src={caseItem.imageUrl} 
                    alt={caseItem.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-block bg-[#1A5653] bg-opacity-10 text-[#1A5653] px-3 py-1 rounded-full text-sm font-medium mb-3">
                    {caseItem.category}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A5653] mb-3">{caseItem.title}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-500 text-sm">
                      <i className="fa-solid fa-chart-line mr-2"></i>
                      <span>节能 {caseItem.results.energyReduction}%</span>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <i className="fa-solid fa-yuan-sign mr-2"></i>
                      <span>年节约 {caseItem.results.costSavings}万</span>
                    </div>
                  </div>
                  <p className="text-gray-600 line-clamp-2 mb-4">{caseItem.description}</p>
                <div className="flex justify-between items-center">
                  <button 
                    className="text-[#1A5653] font-medium flex items-center hover:text-[#154744] transition-colors duration-300"
                    onClick={(e) => handleViewDetail(e, caseItem)}
                  >
                    查看详情 <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                  </button>
                </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredCases.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm mt-8">
              <i className="fa-solid fa-folder-open text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-medium text-gray-500 mb-2">暂无案例</h3>
              <p className="text-gray-400">该类别下暂无相关案例，请选择其他类别查看。</p>
            </div>
          )}
        </div>
      </section>

      {/* 案例成果统计 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">项目成果统计</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              通过我们的专业服务，帮助客户实现了显著的节能效益和环境效益。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "累计改造面积", value: "1000+", unit: "万平方米", icon: "fa-building" },
              { title: "年节约能源成本", value: "5000+", unit: "万元", icon: "fa-yuan-sign" },
              { title: "年减少碳排放", value: "6000+", unit: "吨", icon: "fa-leaf" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <i className={`fa-solid ${stat.icon} text-2xl text-[#1A5653]`}></i>
                </div>
                <div className="flex items-end justify-center mb-4">
                  <span className="text-4xl md:text-5xl font-bold text-[#1A5653]">{stat.value}</span>
                  <span className="text-xl text-gray-500 ml-2 pb-1">{stat.unit}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1A5653]">{stat.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 客户评价 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">客户评价</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              听听我们的客户怎么说。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "山东宜美科的节能改造方案为我们的办公大楼带来了显著的节能效果，不仅降低了运营成本，还改善了办公环境质量。他们的专业团队提供了全程的技术支持和服务，非常值得信赖。",
                author: "某政府机关后勤处处长",
                company: "山东省某政府部门"
              },
              {
                quote: "我们的商业综合体在山东宜美科的帮助下完成了能源系统优化，系统能效提升了40%，年节约能源成本超过300万元。他们的技术实力和服务水平都非常出色。",
                author: "某商业地产公司总经理",
                company: "某大型商业地产集团"
              },
              {
                quote: "山东宜美科为我们工业园区建设的能源中心集成了多种可再生能源，不仅降低了园区整体能耗，还提高了能源供应的可靠性和稳定性。他们的创新技术和解决方案为我们带来了显著的经济效益和环境效益。",
                author: "某工业园区管委会主任",
                company: "某国家级经济技术开发区"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              >
                <div className="text-4xl text-[#34D399] mb-6">"</div>
                <p className="text-gray-600 mb-6 italic">{testimonial.quote}</p>
                <div className="border-t border-gray-100 pt-6">
                  <p className="font-bold text-[#1A5653]">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 案例详情模态框 */}
      {modalOpen && selectedCase && (
        <CaseDetailModal 
          caseItem={selectedCase} 
          onClose={() => setModalOpen(false)} 
        />
      )}
    </div>
  );
}