import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/Card";
import { toast } from "sonner";
import { contactService } from "@/services/dataService";
import { AuthContext } from "@/contexts/authContext";

// 常见问题数据
const faqItems = [
  {
    question: "山东宜美科的主要业务是什么？",
    answer: "山东宜美科主要从事建筑节能改造、绿色建筑咨询、暖通系统优化等业务，为客户提供全方位的建筑能源节能解决方案。"
  },
  {
    question: "建筑节能改造的周期是多久？",
    answer: "建筑节能改造的周期因项目规模和复杂度而异，一般小型项目需要1-2个月，中型项目需要3-6个月，大型项目可能需要6-12个月。"
  },
  {
    question: "节能改造的投资回报率如何？",
    answer: "节能改造的投资回报率取决于项目类型、改造内容和当地能源价格等因素。一般来说，大多数节能改造项目的投资回收期在2-5年之间。"
  },
  {
    question: "山东宜美科是否提供售后和维护服务？",
    answer: "是的，我们提供全面的售后和维护服务，包括系统调试、性能优化、定期维护和技术支持等。我们还提供能效托管运营服务，为客户提供长期的能源管理支持。"
  },
  {
    question: "贵公司是否有相关的资质和认证？",
    answer: "山东宜美科拥有国家高新技术企业证书、节能服务公司备案证书、ISO9001质量管理体系认证、ISO14001环境管理体系认证等多项资质和认证。"
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { config } = useContext(AuthContext);

  // 处理表单输入变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error("请填写完整的联系信息");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // 提交联系表单数据
      await contactService.addContact(formData);
      
      toast.success("您的信息已提交成功，我们将尽快与您联系");
      
      // 重置表单
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      toast.error("提交失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* 页面标题 */}
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">联系我们</h1>
          <p className="text-xl text-gray-100">我们期待与您合作，共同推动建筑能源节能事业的发展</p>
        </div>
      </section>

      {/* 联系信息和地图 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#1A5653] mb-6">联系信息</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fa-solid fa-location-dot text-2xl text-[#1A5653]"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1A5653] mb-1">公司地址</h3>
                    <p className="text-gray-600">山东省济南市高新区舜华路1号齐鲁软件园</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fa-solid fa-phone text-2xl text-[#1A5653]"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1A5653] mb-1">联系电话</h3>
                    <p className="text-gray-600">0531-88888888</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fa-solid fa-envelope text-2xl text-[#1A5653]"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1A5653] mb-1">电子邮箱</h3>
                    <p className="text-gray-600">{config.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fa-solid fa-clock text-2xl text-[#1A5653]"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1A5653] mb-1">工作时间</h3>
                    <p className="text-gray-600">周一至周五 9:00-17:30</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                <h3 className="text-lg font-semibold text-[#1A5653] mb-4">关注我们</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-[#1A5653] bg-opacity-10 hover:bg-[#1A5653] hover:text-white text-[#1A5653] rounded-full flex items-center justify-center transition-all duration-300">
                    <i className="fa-weixin text-xl"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-[#1A5653] bg-opacity-10 hover:bg-[#1A5653] hover:text-white text-[#1A5653] rounded-full flex items-center justify-center transition-all duration-300">
                    <i className="fa-weibo text-xl"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-[#1A5653] bg-opacity-10 hover:bg-[#1A5653] hover:text-white text-[#1A5653] rounded-full flex items-center justify-center transition-all duration-300">
                    <i className="fa-linkedin text-xl"></i>
                  </a>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-64 bg-gray-100 flex items-center justify-center">
                  {/* 这里应该是地图，暂时用占位图替代 */}
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Office%20building%20exterior%20with%20map%20pin%20marker&sign=44e8de1433af0fa12cc335f36f523279" 
                    alt="公司位置地图" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1A5653] mb-4">山东宜美科节能服务有限责任公司</h3>
                  <p className="text-gray-600 mb-4">
                    我们位于山东省济南市高新区，欢迎前来参观考察。
                  </p>
                  <button className="px-6 py-2 bg-[#1A5653] hover:bg-[#154744] text-white font-medium rounded-lg transition-colors duration-300 flex items-center">
                    <i className="fa-solid fa-map-marker-alt mr-2"></i> 查看详细地图
                  </button>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 联系表单 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">发送咨询</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              如有任何问题或需求，请填写下方表单，我们的专业团队将尽快与您联系。
            </p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">姓名 *</label>
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">公司名称</label>
                      <input 
                        type="text" 
                        name="company" 
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                        placeholder="请输入您的公司名称"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">电子邮箱 *</label>
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                        placeholder="请输入您的电子邮箱"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">联系电话 *</label>
                      <input 
                        type="tel" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                        placeholder="请输入您的联系电话"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">咨询主题</label>
                    <select 
                      name="subject" 
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                    >
                      <option value="">请选择咨询主题</option>
                      <option value="节能改造">节能改造</option>
                      <option value="绿色建筑咨询">绿色建筑咨询</option>
                      <option value="暖通系统优化">暖通系统优化</option>
                      <option value="能源管理">能源管理</option>
                      <option value="其他服务">其他服务</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">咨询内容 *</label>
                    <textarea 
                      name="message" 
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300 min-h-[150px]"
                      placeholder="请详细描述您的需求或问题..."
                    ></textarea>
                  </div>
                  
                  <div className="flex justify-center">
                    <button 
                      type="submit" 
                      className="px-8 py-3 bg-[#1A5653] hover:bg-[#154744] text-white font-medium rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 min-w-[160px]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fa-solid fa-spinner fa-spin mr-2"></i> 提交中...
                        </>
                      ) : (
                        <>
                          提交咨询 <i className="fa-solid fa-paper-plane ml-2"></i>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* 常见问题 */}
      <section className="py-16 bg-white" id="faq">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A5653] mb-4">常见问题</h2>
            <div className="w-20 h-1 bg-[#34D399] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              我们整理了一些客户常见的问题，如果您有其他疑问，请随时联系我们。
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`mb-6 ${index !== faqItems.length - 1 ? 'border-b border-gray-100 pb-6' : ''}`}
              >
                <h3 className="text-xl font-bold text-[#1A5653] mb-3">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}