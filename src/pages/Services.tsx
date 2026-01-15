import { motion } from "framer-motion";
import { Card } from "@/components/Card";
import { ServiceDetailCard } from "@/components/ServiceDetailCard";

// 服务类别数据
const serviceCategories = [
  {
    id: 1,
    title: "低碳零碳技术服务",
    icon: "fa-leaf",
    description: "为客户提供全方位的低碳战略规划和咨询服务，助力企业实现碳达峰碳中和目标。"
  },
  {
    id: 2,
    title: "高效建筑能源系统",
    icon: "fa-solar-system",
    description: "设计和建设高效、节能的建筑能源系统，降低建筑能耗，提高能源利用效率。"
  },
  {
    id: 3,
    title: "建筑能源环境调适",
    icon: "fa-wind",
    description: "提供专业的建筑能源环境调适服务，优化建筑室内环境，提升人员舒适度。"
  }
];

// 服务详情数据
const serviceDetails = [
  {
    id: 1,
    title: "低碳委碳园区规划咨询",
    description: "根据客户需求，提供定制化的低碳园区规划方案，包括能源系统优化、碳排放管理、可再生能源利用等方面的咨询服务。",
    benefits: [
      "降低园区整体碳排放强度",
      "优化能源结构，提高可再生能源比例",
      "提升园区可持续发展水平",
      "增强企业社会责任感和品牌价值"
    ]
  },
  {
    id: 2,
    title: "区域能源规划设计",
    description: "针对特定区域的能源需求和供应情况，进行全面的能源规划和设计，实现区域能源的高效利用和优化配置。",
    benefits: [
      "提高区域能源利用效率",
      "降低区域能源供应成本",
      "减少能源基础设施重复建设",
      "提升区域能源供应的可靠性和稳定性"
    ]
  },
  {
    id: 3,
    title: "建筑环境和能源系统模拟优化",
    description: "利用先进的模拟软件，对建筑环境和能源系统进行模拟分析，优化系统设计和运行策略。",
    benefits: [
      "优化建筑设计，提高能源利用效率",
      "预测建筑能耗，评估节能潜力",
      "验证节能措施的有效性",
      "为建筑节能改造提供科学依据"
    ]
  },
  {
    id: 4,
    title: "\"热泵+\"可再生能源设计建设",
    description: "集成热泵技术与太阳能、地热能等可再生能源，为建筑提供高效、清洁的供热制冷解决方案。",
    benefits: [
      "显著降低建筑能耗和运行成本",
      "减少对传统能源的依赖",
      "降低碳排放，保护环境",
      "提高建筑能源供应的稳定性和可靠性"
    ]
  },
  {
    id: 5,
    title: "高效机房设计建设",
    description: "设计和建设高效的 HVAC 机房系统，优化设备选型和系统配置，提高机房系统的能源利用效率。",
    benefits: [
      "降低机房系统能耗",
      "提高设备运行效率和可靠性",
      "减少设备维护成本",
      "延长设备使用寿命"
    ]
  },
  {
    id: 6,
    title: "建筑能效提升和节能更新",
    description: "对既有建筑进行全面的能源审计和评估，制定科学的节能改造方案，提升建筑能效水平。",
    benefits: [
      "降低建筑能耗和运行成本",
      "改善建筑室内环境质量",
      "提升建筑价值和市场竞争力",
      "减少碳排放，保护环境"
    ]
  },
  {
    id: 7,
    title: "机电系统深度调适与性能优化",
    description: "对建筑机电系统进行全面的调试和优化，确保系统运行在最佳状态，提高系统性能和效率。",
    benefits: [
      "提高机电系统运行效率",
      "降低系统能耗和运行成本",
      "延长设备使用寿命",
      "提升系统运行的稳定性和可靠性"
    ]
  },
  {
    id: 8,
    title: "智慧能碳一体化云平台",
    description: "开发和部署智慧能碳一体化云平台，实现对建筑能源消耗和碳排放的实时监测、分析和管理。",
    benefits: [
      "实时监测能源消耗和碳排放",
      "及时发现能源浪费和系统故障",
      "优化能源管理策略，降低能源成本",
      "为碳减排决策提供数据支持"
    ]
  },
  {
    id: 9,
    title: "能效托管运营服务",
    description: "提供专业的能效托管运营服务，负责建筑能源系统的运行、维护和管理，确保系统高效运行。",
    benefits: [
      "降低客户能源管理成本",
      "提高能源系统运行效率",
      "转移能源价格波动风险",
      "获得稳定的节能收益"
    ]
  }
];

export default function Services() {
  return (
    <div className="w-full">
      {/* 页面标题 */}
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">我们的服务</h1>
          <p className="text-xl text-gray-100">专业的建筑能源节能整体解决方案</p>
        </div>
      </section>

      {/* 服务类别 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">服务类别</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              山东宜美科专注于三大核心业务领域，为客户提供全方位的建筑能源节能解决方案。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <Card className="h-full bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="p-8">
                    <div className="w-16 h-16 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mb-6">
                      <i className={`fa-solid ${category.icon} text-2xl text-[#1A5653]`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-[#1A5653] mb-4">{category.title}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 服务详情 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">服务详情</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们提供全方位的建筑能源节能服务，满足客户在不同阶段的需求。
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {serviceDetails.map((detail, index) => (
              <motion.div
                key={detail.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ServiceDetailCard service={detail} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 服务流程 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">服务流程</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们拥有标准化的服务流程，确保为客户提供高效、专业的服务体验。
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            {/* 流程线 */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#E5E7EB]"></div>
            
            {/* 流程步骤 */}
            {[
              { title: "需求分析", description: "深入了解客户需求和建筑现状，进行全面的能源审计和评估" },
              { title: "方案设计", description: "根据分析结果，制定个性化的节能解决方案和实施计划" },
              { title: "方案确认", description: "与客户充分沟通，确认方案细节和实施时间表" },
              { title: "工程实施", description: "专业团队严格按照方案进行工程实施，确保质量和进度" },
              { title: "调试优化", description: "对系统进行全面调试和优化，确保系统高效运行" },
              { title: "运维服务", description: "提供长期的运维服务和技术支持，持续优化系统性能" }
            ].map((step, index) => (
              <motion.div 
                key={index}
                className={`flex flex-col md:flex-row items-center mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-[#1A5653] mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                <div className="z-10 w-12 h-12 rounded-full bg-[#34D399] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                  {index + 1}
                </div>
                <div className="md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 客户收益 */}
      <section className="py-20 bg-[#1A5653] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">客户收益</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-100 max-w-3xl mx-auto">
              选择山东宜美科的服务，您将获得多方面的收益和价值。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "降低能源成本", icon: "fa-chart-line", description: "通过节能改造，显著降低建筑能源消耗和运行成本" },
              { title: "提升建筑价值", icon: "fa-building", description: "提高建筑能效水平，增强建筑市场竞争力和价值" },
              { title: "改善环境质量", icon: "fa-leaf", description: "优化建筑室内环境，提升人员舒适度和工作效率" },
              { title: "实现可持续发展", icon: "fa-globe", description: "减少碳排放，助力企业实现可持续发展目标" }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white bg-opacity-10 p-6 rounded-xl backdrop-blur-sm"
              >
                <div className="w-16 h-16 bg-[#34D399] bg-opacity-20 rounded-full flex items-center justify-center mb-6">
                  <i className={`fa-solid ${benefit.icon} text-2xl text-[#34D399]`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-200">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}