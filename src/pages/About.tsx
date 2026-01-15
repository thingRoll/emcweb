import { motion } from "framer-motion";
import { Card } from "@/components/Card";

// 公司简介数据
const companyInfo = {
  title: "关于山东宜美科",
  subtitle: "专业的建筑能源节能整体解决方案提供商",
  description: "山东宜美科节能服务有限责任公司成立于2010年，是一家专注于建筑节能改造、绿色建筑咨询、暖通系统优化的高新技术企业。公司拥有一支由建筑能源专家、暖通工程师、节能技术研发人员组成的专业团队，致力于为客户提供全方位的建筑能源节能解决方案。",
  vision: "成为中国领先的建筑能源节能服务提供商，推动建筑行业的可持续发展",
  mission: "通过技术创新和优质服务，帮助客户降低能源消耗，减少碳排放，创造更舒适、更环保的建筑环境"
};

// 发展历程数据
const timeline = [
  {
    year: "2010年",
    event: "山东宜美科节能服务有限责任公司正式成立"
  },
  {
    year: "2013年",
    event: "获得国家高新技术企业认定，成为山东省节能服务行业的领军企业"
  },
  {
    year: "2016年",
    event: "完成首个大型商业综合体节能改造项目，年节约电费超过200万元"
  },
  {
    year: "2019年",
    event: "推出自主研发的智慧能碳一体化云平台，实现建筑能源管理的智能化"
  },
  {
    year: "2022年",
    event: "业务范围扩展至全国多个省市，累计完成节能改造面积超过1000万平方米"
  },
  {
    year: "2026年",
    event: "持续创新，引领建筑能源节能行业的技术发展和应用"
  }
];

// 团队成员数据
const teamMembers = [
  {
    id: 1,
    name: "张明",
    position: "董事长",
    description: "毕业于清华大学建筑环境与能源应用工程专业，拥有20年建筑能源领域经验",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Middle-aged%20Chinese%20man%20in%20business%20suit%2C%20confident%20smile&sign=eb1a689032295e7b068bc42da6cfbe49"
  },
  {
    id: 2,
    name: "李华",
    position: "技术总监",
    description: "工学博士，专注于热泵技术和可再生能源在建筑中的应用研究",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Middle-aged%20Chinese%20woman%20in%20business%20attire%2C%20professional%20expression&sign=1fa09f21eec57c98234841a9a259070e"
  },
  {
    id: 3,
    name: "王强",
    position: "运营总监",
    description: "拥有丰富的项目管理和运营经验，负责公司多个重大节能改造项目",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Young%20Chinese%20man%20in%20business%20clothes%2C%20energetic%20appearance&sign=734295c8c9d7024182e31ac7750cd51e"
  }
];

// 资质证书数据
const certifications = [
  {
    id: 1,
    name: "国家高新技术企业证书",
    year: "2013-2026"
  },
  {
    id: 2,
    name: "节能服务公司备案证书",
    year: "2014-2026"
  },
  {
    id: 3,
    name: "ISO9001质量管理体系认证",
    year: "2015-2026"
  },
  {
    id: 4,
    name: "ISO14001环境管理体系认证",
    year: "2016-2026"
  }
];

export default function About() {
  return (
    <div className="w-full">
      {/* 页面标题 */}
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{companyInfo.title}</h1>
          <p className="text-xl text-gray-100">{companyInfo.subtitle}</p>
        </div>
      </section>

      {/* 公司简介 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#1A5653] mb-6">公司简介</h2>
              <div className="prose max-w-none text-gray-700">
                <p className="mb-4">{companyInfo.description}</p>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm my-6">
                  <h3 className="text-xl font-semibold text-[#1A5653] mb-2">我们的愿景</h3>
                  <p>{companyInfo.vision}</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm my-6">
                  <h3 className="text-xl font-semibold text-[#1A5653] mb-2">我们的使命</h3>
                  <p>{companyInfo.mission}</p>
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
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20office%20interior%20of%20a%20sustainable%20energy%20company&sign=71aeed768f459b8fe82797f4c3da0158" 
                alt="山东宜美科办公环境" 
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">发展历程</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              山东宜美科始终坚持技术创新和优质服务，不断发展壮大，成为建筑能源节能领域的知名企业。
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            {/* 时间轴线 */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#E5E7EB]"></div>
            
            {/* 时间点 */}
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                className={`flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <h3 className="text-xl font-bold text-[#1A5653] mb-2">{item.year}</h3>
                  <p className="text-gray-600">{item.event}</p>
                </div>
                <div className="z-10 w-2/12 flex justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#34D399] border-4 border-white shadow-lg"></div>
                </div>
                <div className="w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 核心团队 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">核心团队</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们拥有一支专业、高效、创新的团队，为客户提供最优质的服务和解决方案。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1A5653] mb-1">{member.name}</h3>
                  <p className="text-[#2563EB] font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 资质证书 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">资质证书</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              山东宜美科拥有多项权威认证和资质，为客户提供可靠的技术和服务保障。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="w-16 h-16 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                    <i className="fa-solid fa-certificate text-2xl text-[#1A5653]"></i>
                  </div>
                  <h3 className="text-center text-lg font-semibold text-[#1A5653] mb-2">{cert.name}</h3>
                  <p className="text-center text-sm text-gray-500">{cert.year}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}