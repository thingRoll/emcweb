import { motion } from "framer-motion";
import { Card } from "@/components/Card";

// 核心技术数据
const coreTechnologies = [
  {
    id: 1,
    title: "城区智能降碳",
    description: "利用大数据、人工智能等先进技术，对城区能源消耗和碳排放进行实时监测、分析和优化，实现城区碳排放的精准管理和有效降低。",
    features: [
      "基于物联网的能源监测网络",
      "人工智能能耗预测和优化算法",
      "碳排放实时监测和分析系统",
      "智能调控和管理平台"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Smart%20city%20carbon%20reduction%20technology%20visualization&sign=55207f75462fbccc8e4db8ee0541c743"
  },
  {
    id: 2,
    title: "路径规划",
    description: "综合考虑能源供应、需求、价格等多种因素，利用智能算法为客户提供最优的能源管理和碳减排路径规划方案。",
    features: [
      "多目标优化算法",
      "能源系统仿真模型",
      "碳足迹评估工具",
      "投资回报分析系统"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Energy%20path%20planning%20algorithm%20visualization&sign=523c842dcd14cc318e35fb62a644c403"
  },
  {
    id: 3,
    title: "高效\"热泵+\"能源系统",
    description: "集成热泵技术与太阳能、地热能等可再生能源，为建筑提供高效、清洁的供热制冷解决方案，显著降低建筑能耗。",
    features: [
      "热泵系统优化设计",
      "多能源互补系统集成",
      "智能控制系统",
      "高效热交换技术"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Heat%20pump%20system%20integration%20with%20renewable%20energy&sign=4155786724375c0f21989c952269b909"
  },
  {
    id: 4,
    title: "\"浅层地热+\"系统优化集成",
    description: "开发和应用浅层地热资源，结合其他能源技术，为建筑提供高效、稳定的能源供应系统。",
    features: [
      "地热井优化设计",
      "地埋管换热器优化布局",
      "地源热泵系统集成",
      "系统性能监测和优化"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shallow%20geothermal%20energy%20system%20installation&sign=c300f837354536cf6e5160dfb5de396e"
  },
  {
    id: 5,
    title: "建筑能源环境全过程调适",
    description: "从设计、施工到运行的全生命周期，对建筑能源系统和室内环境进行全面调适和优化，确保系统高效运行和环境舒适。",
    features: [
      "建筑性能模拟和优化",
      "设备调试和性能测试",
      "系统平衡和优化",
      "运行策略优化"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Building%20energy%20environment%20adjustment%20process&sign=f6355eb750a3744153a09f9a29ee2cab"
  },
  {
    id: 6,
    title: "自适应能源调度与管理系统",
    description: "开发智能的能源调度和管理系统，根据能源供应和需求的变化，自动调整能源分配和使用策略，实现能源的高效利用。",
    features: [
      "实时能源监测和分析",
      "智能预测和调度算法",
      "多能源协同控制",
      "需求响应管理"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Adaptive%20energy%20management%20system%20dashboard&sign=bd8a73c435ff7260535936302ca165db"
  },
  {
    id: 7,
    title: "全场景高速数据运维系统",
    description: "建立覆盖全场景的高速数据采集、传输、存储和分析系统，为能源管理和运维提供数据支持和决策依据。",
    features: [
      "物联网数据采集终端",
      "高速数据传输网络",
      "大数据存储和分析平台",
      "智能预警和故障诊断"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=High-speed%20data%20operation%20and%20maintenance%20system&sign=5e3aabd5cb1f1762d073cfd9268f572c"
  },
  {
    id: 8,
    title: "工艺余热余压精确回收",
    description: "开发先进的余热余压回收技术，对工业生产过程中的余热余压进行精确回收和利用，提高能源利用效率。",
    features: [
      "余热余压资源评估",
      "高效回收设备设计",
      "能量转换和利用系统",
      "系统性能监测和优化"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Industrial%20waste%20heat%20recovery%20system&sign=e3aca8220dfeaaf382384a682112f8f0"
  }
];

export default function Technologies() {
  return (
    <div className="w-full">
      {/* 页面标题 */}
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">核心技术</h1>
          <p className="text-xl text-gray-100">领先的建筑能源节能技术解决方案</p>
        </div>
      </section>

      {/* 技术概述 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#1A5653] mb-6">技术创新驱动绿色发展</h2>
              <div className="prose max-w-none text-gray-700">
                <p className="mb-4">
                  山东宜美科拥有一支专业的技术研发团队，致力于建筑能源节能技术的创新和应用。我们的核心技术涵盖城区智能降碳、高效能源系统、智慧运维等多个领域，为客户提供全方位的技术支持和解决方案。
                </p>
                <p className="mb-4">
                  通过持续的技术创新和研发投入，我们已取得多项专利和技术成果，并在多个大型项目中成功应用，为客户创造了显著的经济效益和环境效益。
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {["低碳技术", "可再生能源", "智能控制", "能效管理", "数据运维"].map((tag, index) => (
                    <span 
                      key={index}
                      className="inline-block bg-[#1A5653] bg-opacity-10 text-[#1A5653] px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-[#34D399] opacity-20 rounded-full -z-10"></div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#2563EB] opacity-20 rounded-full -z-10"></div>
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Advanced%20energy%20technology%20research%20and%20development%20lab&sign=cb0209528d481df4894a6c9d5760e643" 
                alt="山东宜美科技术研发" 
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 核心技术详情 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">核心技术体系</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们拥有完善的技术体系，涵盖建筑能源节能的各个环节，为客户提供全方位的技术支持和解决方案。
            </p>
          </div>
          
          <div className="space-y-20">
            {coreTechnologies.map((tech, index) => (
              <motion.div 
                key={tech.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 0 ? '' : 'lg:grid-flow-dense'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className={`${index % 2 === 0 ? '' : 'lg:col-start-2'}`}>
                  <div className="bg-white p-1 rounded-xl shadow-xl">
                    <img 
                      src={tech.imageUrl} 
                      alt={tech.title} 
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                </div>
                <div className={`${index % 2 === 0 ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#1A5653] mb-6">{tech.title}</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">{tech.description}</p>
                  <div className="space-y-4">
                    {tech.features.map((feature, fIndex) => (
                      <motion.div 
                        key={fIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: fIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <div className="w-6 h-6 bg-[#34D399] rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                          <i className="fa-solid fa-check text-white text-xs"></i>
                        </div>
                        <p className="text-gray-700">{feature}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 技术优势 */}
      <section className="py-20 bg-white"><div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">技术优势</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              山东宜美科的核心技术具有显著的优势和特色，为客户创造更大的价值。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "技术创新", icon: "fa-lightbulb", description: "持续的技术创新和研发投入，保持技术领先优势" },
              { title: "系统集成", icon: "fa-cubes", description: "多技术、多系统的综合集成能力，提供整体解决方案" },
              { title: "专业团队", icon: "fa-users", description: "拥有一支专业、高效、经验丰富的技术团队" },
              { title: "实践经验", icon: "fa-building-circle-check", description: "丰富的项目实践经验，确保技术应用的可靠性和有效性" }
            ].map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mb-6">
                  <i className={`fa-solid ${advantage.icon} text-2xl text-[#1A5653]`}></i>
                </div>
                <h3 className="text-xl font-bold text-[#1A5653] mb-3">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 技术研发投入 */}
      <section className="py-20 bg-[#1A5653] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">技术研发投入</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-100 max-w-3xl mx-auto">
              山东宜美科高度重视技术研发，持续加大研发投入，不断提升技术创新能力。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "研发团队", value: "50+", description: "专业技术研发人员" },
              { title: "专利技术", value: "30+", description: "已授权发明专利和实用新型专利" },
              { title: "研发投入", value: "15%+", description: "每年营收的研发投入比例" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white bg-opacity-10 p-8 rounded-xl text-center backdrop-blur-sm"
              >
                <div className="text-5xl md:text-6xl font-bold text-[#34D399] mb-4">{stat.value}</div>
                <h3 className="text-xl font-bold mb-3">{stat.title}</h3>
                <p className="text-gray-200">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}