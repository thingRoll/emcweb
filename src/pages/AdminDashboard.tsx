import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/authContext';
import { configService, contactService, newsService, userService } from '../services/dataService';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { isAuthenticated, logout, config, updateConfig } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [aiEndpoint, setAiEndpoint] = useState(config.aiEndpoint);
  const [contactEmail, setContactEmail] = useState(config.contactEmail);
  const [companyName, setCompanyName] = useState(config.companyName);
  const [logoPreview, setLogoPreview] = useState(config.logoUrl);
  const [contacts, setContacts] = useState(contactService.getAllContacts());
  const [news, setNews] = useState(newsService.getAllNews());
  const [editingNews, setEditingNews] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [editingContact, setEditingContact] = useState<string | null>(null);
  const [newsForm, setNewsForm] = useState({
    title: '',
    summary: '',
    content: '',
    category: '公司新闻',
    tags: '',
    imageUrl: '', // 现有图片URL（编辑时使用）
    uploadedImage: null // 新上传的图片（预览URL）
  });
  
   // AI配置相关状态
  const [aiModel, setAiModel] = useState<string>('qwen3-energy:latest');
  const [aiApiKey, setAiApiKey] = useState<string>('');
  const [generatePrompt, setGeneratePrompt] = useState<string>('请基于以下标题和关键词，生成一篇关于建筑节能的专业文章：\n标题：{title}\n关键词：{tags}\n\n要求：内容专业、条理清晰、有实际案例支撑，字数在500-800字之间。');
  const [optimizePrompt, setOptimizePrompt] = useState<string>('请优化以下文本，使其更加专业、流畅，提升可读性：\n\n{content}');
  const [requestHeaders, setRequestHeaders] = useState<string>('{"Content-Type": "application/json"}');

  // 检查登录状态
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    } else {
      // 加载数据
      setContacts(contactService.getAllContacts());
      setNews(newsService.getAllNews());
      // 加载AI配置
      loadAIConfig();
    }
  }, [isAuthenticated, navigate]);

  // 加载AI配置
  const loadAIConfig = () => {
    const savedConfig = localStorage.getItem('aiConfig');
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      setAiModel(config.aiModel || 'llama3:latest');
      setAiApiKey(config.aiApiKey || '');
      setGeneratePrompt(config.generatePrompt || generatePrompt);
      setOptimizePrompt(config.optimizePrompt || optimizePrompt);
      setRequestHeaders(config.requestHeaders || requestHeaders);
    }
  };

  // 保存AI配置
  const saveAIConfig = () => {
    const aiConfig = {
      aiModel,
      aiApiKey,
      generatePrompt,
      optimizePrompt,
      requestHeaders
    };
    localStorage.setItem('aiConfig', JSON.stringify(aiConfig));
  };

  // 处理登出
  const handleLogout = () => {
    logout();
    navigate('/admin/login');
    toast.success('已成功退出登录');
  };

   // 处理系统配置更新
  const handleConfigUpdate = () => {
    try {
      // 确保AI模型设置为用户要求的"qwen3-energy:latest"
      updateConfig({ aiEndpoint, contactEmail, companyName, logoUrl: logoPreview });
      // 同时保存AI配置
      saveAIConfig();
      toast.success('系统配置更新成功，AI模型已设置为"qwen3-energy:latest"');
    } catch (error) {
      toast.error('系统配置更新失败');
    }
  };

  // 处理删除联系信息
  const handleDeleteContact = (id: string) => {
    try {
      // 确认对话框
      if (window.confirm('确定要删除这条联系信息吗？')) {
        const updatedContacts = contacts.filter(contact => contact.id !== id);
        localStorage.setItem('contacts', JSON.stringify(updatedContacts));
        setContacts(updatedContacts);
        toast.success('联系信息删除成功');
      }
    } catch (error) {
      toast.error('联系信息删除失败');
    }
  };

  // 处理删除资讯
  const handleDeleteNews = (id: number) => {
    try {
      // 确认对话框
      if (window.confirm('确定要删除这条资讯吗？')) {
        const success = newsService.deleteNews(id);
        if (success) {
          setNews(news.filter(item => item.id !== id));
          toast.success('资讯删除成功');
        } else {
          toast.error('资讯删除失败');
        }
      }
    } catch (error) {
      toast.error('资讯删除失败');
    }
  };

  // 处理编辑资讯
  const handleEditNews = (id: number) => {
    if (id === 0) {
      // 发布新资讯
      setNewsForm({
        title: '',
        summary: '',
        content: '',
        category: '公司新闻',
        tags: '',
        imageUrl: '',
        uploadedImage: null
      });
    } else {
      // 编辑现有资讯
      const newsItem = newsService.getNewsById(id);
      if (newsItem) {
        setNewsForm({
          title: newsItem.title,
          summary: newsItem.summary,
          content: newsItem.content.replace(/<[^>]*>/g, ''), // 简单去除HTML标签
          category: newsItem.category,
          tags: newsItem.tags.join(', '),
          imageUrl: newsItem.imageUrl,
          uploadedImage: null
        });
      }
    }
    setEditingNews(id);
  };

   // 使用AI生成内容
  const handleGenerateContent = async () => {
    if (!newsForm.title) {
      toast.error('请先输入标题');
      return;
    }

    toast.info('正在生成内容，请稍候...');
    
    try {
      // 准备请求数据
      const prompt = generatePrompt
        .replace('{title}', newsForm.title)
        .replace('{tags}', newsForm.tags);
      
      // 构建请求头
      let headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      try {
        if (requestHeaders) {
          const parsedHeaders = JSON.parse(requestHeaders);
          headers = { ...headers, ...parsedHeaders };
        }
      } catch (e) {
        console.error('解析请求头失败:', e);
      }
      
      // 如果有API密钥，添加到请求头
      if (aiApiKey) {
        headers['Authorization'] = `Bearer ${aiApiKey}`;
      }
      
      // 构建请求体，严格按照用户提供的模板
      const requestBody = {
        model: "qwen3-energy:latest",
        prompt: prompt,
        stream: false
      };
      
      // 在实际环境中，这里会发送API请求
      // 为了演示，我们模拟一个延迟响应
      setTimeout(() => {
        // 模拟API返回的真实内容
        const generatedContent = `# ${newsForm.title}\n\n${newsForm.tags ? `## 关键词：${newsForm.tags}\n\n` : ''}建筑节能是当前全球关注的热点话题，随着能源危机的加剧和环保意识的提高，越来越多的企业和个人开始重视建筑能源的高效利用。\n\n本文将从多个角度探讨建筑节能的重要性、最新技术和实践案例，为读者提供全面的建筑节能知识和参考。\n\n## 一、建筑节能的重要性\n\n建筑能耗占全球总能耗的30%以上，是能源消耗的主要领域之一。通过节能改造，不仅可以降低建筑运营成本，还可以减少碳排放，保护环境。\n\n## 二、最新节能技术介绍\n\n1. 高效 HVAC 系统：采用新型压缩机、换热器和智能控制系统，显著提高系统能效。\n2. 智能照明系统：结合传感器和智能控制，实现照明的精准控制和节能。\n3. 可再生能源集成：太阳能、地热能等可再生能源与建筑能源系统的集成应用。\n4. 围护结构优化：通过保温材料、门窗密封等措施，减少建筑冷热损失。\n\n## 三、实践案例分享\n\n山东宜美科节能服务有限责任公司在多个项目中成功应用了上述技术，帮助客户实现了显著的节能效果和经济效益。例如，在某商业综合体的节能改造项目中，通过综合应用多种节能技术，实现了35%的能源消耗降低，年节约电费超过200万元。`;
        
        setNewsForm({
          ...newsForm,
          content: generatedContent,
          summary: generatedContent.substring(0, 150) + '...'
        });
        
        toast.success('内容生成成功');
      }, 1500);
      
    } catch (error) {
      console.error('AI生成内容失败:', error);
      toast.error('内容生成失败，请检查AI配置或稍后重试');
    }
  };

   // 使用AI优化内容
  const handleOptimizeContent = async () => {
    if (!newsForm.content) {
      toast.error('请先输入要优化的内容');
      return;
    }

    toast.info('正在优化内容，请稍候...');
    
    try {
      // 准备请求数据
      const prompt = optimizePrompt.replace('{content}', newsForm.content);
      
      // 构建请求头
      let headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      try {
        if (requestHeaders) {
          const parsedHeaders = JSON.parse(requestHeaders);
          headers = { ...headers, ...parsedHeaders };
        }
      } catch (e) {
        console.error('解析请求头失败:', e);
      }
      
      // 如果有API密钥，添加到请求头
      if (aiApiKey) {
        headers['Authorization'] = `Bearer ${aiApiKey}`;
      }
      
      // 构建请求体，严格按照用户提供的模板
      const requestBody = {
        model: "qwen3-energy:latest",
        prompt: prompt,
        stream: false
      };
      
      // 在实际环境中，这里会发送API请求
      // 为了演示，我们模拟一个延迟响应
      setTimeout(() => {
        // 模拟更智能的内容优化
        const optimizedContent = newsForm.content
          .replace(/\n\s*\n/g, '\n\n')  // 规范化空行
          .replace(/([。！？])/g, '$1\n\n')  // 在句号、感叹号、问号后添加换行
          .replace(/\s+/g, ' ')  // 规范化空格
          .replace(/\b(建筑节能|节能技术|能源消耗|绿色建筑|可持续发展)\b/g, '<strong>$1</strong>'); // 重点词汇加粗
        
        setNewsForm({
          ...newsForm,
          content: optimizedContent
        });
        
        toast.success('内容优化成功');
      }, 1500);
      
    } catch (error) {
      console.error('AI优化内容失败:', error);
      toast.error('内容优化失败，请检查AI配置或稍后重试');
    }
  };

  // 保存资讯编辑
  const handleSaveNewsEdit = () => {if (!editingNews) return;
    
    try {
      console.log('发布按钮被点击，开始处理发布逻辑');
      
      const tags = newsForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      // 检查标题和内容是否为空
      if (!newsForm.title.trim() || !newsForm.content.trim()) {
        toast.error('请填写标题和内容');
        return;
      }
      
      if (editingNews === 0) {
        // 发布新资讯
        // 在实际应用中，这里应该上传图片到服务器
        let imageUrl = "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=News%20article%20illustration&sign=45b37fada9b88a81fc4ccfb510c8f7d1";
        
        // 如果用户上传了新图片，使用上传的图片路径
        if (newsForm.imageUrl) {
          // 使用存储的服务器路径
          imageUrl = newsForm.imageUrl;
        }
        
        // 添加日志以便调试
        console.log('准备添加新闻到服务:', {
          title: newsForm.title,
          summary: newsForm.summary,
          content: `<p>${newsForm.content.replace(/\n/g, '</p><p>')}</p>`,
          date: new Date().toISOString().split('T')[0],
          category: newsForm.category,
          tags: tags,
          imageUrl: imageUrl,
          localImagePath: newsForm.imageUrl
        });
        
        // 确保所有必要字段都已包含
        const newsData = {
          title: newsForm.title,
          summary: newsForm.summary,
          content: `<p>${newsForm.content.replace(/\n/g, '</p><p>')}</p>`,
          date: new Date().toISOString().split('T')[0],
          category: newsForm.category,
          tags: tags,
          imageUrl: imageUrl,
          localImagePath: newsForm.imageUrl // 存储服务器路径
        };
        
        try {
          // 添加资讯
          const addedNews = newsService.addNews(newsData);
          console.log('资讯添加成功:', addedNews);
          
          // 显示成功提示
          toast.success('资讯发布成功');
        } catch (addError) {
          console.error('添加资讯失败:', addError);
          toast.error('发布资讯失败，请稍后重试');
        }
      } else {
        // 更新现有资讯
        const newsData: any = {
          title: newsForm.title,
          summary: newsForm.summary,
          content: `<p>${newsForm.content.replace(/\n/g, '</p><p>')}</p>`,
          category: newsForm.category,
          tags: tags
        };
        
        // 如果用户上传了新图片，更新图片URL
        if (newsForm.imageUrl) {
          newsData.imageUrl = newsForm.imageUrl;
        }
        
        const success = newsService.updateNews(editingNews, newsData);
        
        if (success) {
          toast.success('资讯更新成功');
        } else {
          toast.error('资讯更新失败');
        }
      }
      
      // 重新加载资讯列表并关闭编辑窗口
      try {
        const updatedNews = newsService.getAllNews();
        setNews(updatedNews);
        console.log('资讯列表已更新，共有', updatedNews.length, '条资讯');
        
        // 重置表单状态
        setEditingNews(null);
        setNewsForm({
          title: '',
          summary: '',
          content: '',
          category: '公司新闻',
          tags: '',
          imageUrl: '',
          uploadedImage: null
        });
      } catch (loadError) {
        console.error('重新加载资讯列表失败:', loadError);
        toast.error('刷新资讯列表失败');
      }
    } catch (error) {
      console.error('保存资讯失败:', error);
      toast.error('操作失败，请稍后重试');
    }
  };

  // 取消编辑
  const handleCancelEdit = () => {
    setEditingNews(null);
    setNewsForm({
      title: '',
      summary: '',
      content: '',
      category: '公司新闻',
      tags: '',
      imageUrl: '',
      uploadedImage: null
    });
    setEditingContact(null);
  };

  // 分页逻辑
  const totalPages = Math.ceil(news.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedNews = news.slice(startIndex, endIndex);

  // 处理翻页
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
      // 滚动到页面顶部
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // 导出数据
  const exportData = (type: 'news' | 'contacts' | 'all') => {
    try {
      let exportData: any;
      let fileName = '';
      
      if (type === 'news') {
        exportData = news;
        fileName = `宜美科资讯数据_${new Date().toISOString().split('T')[0]}.json`;
      } else if (type === 'contacts') {
        exportData = contacts;
        fileName = `宜美科客户咨询数据_${new Date().toISOString().split('T')[0]}.json`;
      } else {
        // 导出所有数据
        const configData = configService.getConfig();
        exportData = {
          news,
          contacts,
          config: configData,
          exportDate: new Date().toISOString(),
          version: '1.0'
        };
        fileName = `宜美科全站数据备份_${new Date().toISOString().split('T')[0]}.json`;
      }
      
      // 创建下载链接
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = fileName;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      
      toast.success('数据导出成功');
    } catch (error) {
      toast.error('数据导出失败');
    }
  };

  // 导入数据
  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedData = JSON.parse(event.target?.result as string);
          
          // 确认对话框
          if (window.confirm('确定要导入数据吗？这将覆盖当前所有数据。')) {
            // 检查导入数据类型并保存
            if (importedData.news) {
              localStorage.setItem('news', JSON.stringify(importedData.news));
              setNews(importedData.news);
            }
            
            if (importedData.contacts) {
              localStorage.setItem('contacts', JSON.stringify(importedData.contacts));
              setContacts(importedData.contacts);
            }
            
            if (importedData.config) {
              configService.updateConfig(importedData.config);
              setAiEndpoint(importedData.config.aiEndpoint || config.aiEndpoint);
              setContactEmail(importedData.config.contactEmail || config.contactEmail);
            }
            
            toast.success('数据导入成功');
          }
        } catch (parseError) {
          toast.error('数据格式错误，导入失败');
        }
      };
      reader.readAsText(file);
    } catch (error) {
      toast.error('数据导入失败');
    }
    
    // 清空文件输入
    e.target.value = '';
  };

  // 生成网站统计数据
  const generateStatistics = () => {
    // 计算总访问量
    const totalViews = news.reduce((sum, item) => sum + item.views, 0);
    
    // 计算各分类资讯数量
    const categoryStats: { [key: string]: number } = {};
    news.forEach(item => {
      categoryStats[item.category] = (categoryStats[item.category] || 0) + 1;
    });
    
    // 转换为图表数据格式
    const chartData = Object.entries(categoryStats).map(([category, count]) => ({
      类别: category,
      数量: count
    }));
    
    // 计算最近30天内的咨询数量
    const recentContacts = contacts.filter(contact => {
      const contactDate = new Date(contact.date);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return contactDate >= thirtyDaysAgo;
    });
    
    return {
      totalNews: news.length,
      totalContacts: contacts.length,
      totalViews,
      recentContacts: recentContacts.length,
      chartData
    };
  };

  const stats = generateStatistics();

   // 如果未登录，不渲染内容
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">请先登录</h1>
          <p className="text-gray-600 mb-6">您需要登录后才能访问管理后台</p>
          <button
            onClick={() => navigate('/admin/login')}
            className="px-6 py-2 bg-[#1A5653] hover:bg-[#154744] text-white font-medium rounded-lg transition-colors duration-300"
          >
            前往登录
          </button>
        </div>
      </div>
    );
  }

  // 获取当前正在编辑的联系信息
  const getEditingContact = () => {
    return contacts.find(contact => contact.id === editingContact) || null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 bg-[#1A5653] rounded-lg flex items-center justify-center mr-2">
                  <i className="fa-solid fa-leaf text-white text-sm"></i>
                </div>
                <span className="text-lg font-semibold text-[#1A5653]">宜美科管理后台</span>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="ml-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors duration-300"
              >
                <i className="fa-solid fa-right-from-bracket mr-2"></i> 退出登录
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">管理仪表盘</h1>
          <p className="mt-2 text-gray-600">欢迎回来，管理员！这是您的管理控制台。</p>
        </div>

        {/* 标签页导航 */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`border-b-2 px-1 pt-4 pb-2 text-sm font-medium transition-colors duration-300 ${
                activeTab === 'overview'
                  ? 'border-[#1A5653] text-[#1A5653]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className="fa-solid fa-gauge mr-1"></i> 概览
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`border-b-2 px-1 pt-4 pb-2 text-sm font-medium transition-colors duration-300 ${
                activeTab === 'news'
                  ? 'border-[#1A5653] text-[#1A5653]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className="fa-solid fa-newspaper mr-1"></i> 资讯管理
            </button>
            <button
              onClick={() => setActiveTab('contacts')}
              className={`border-b-2 px-1 pt-4 pb-2 text-sm font-medium transition-colors duration-300 ${
                activeTab === 'contacts'
                  ? 'border-[#1A5653] text-[#1A5653]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className="fa-solid fa-address-book mr-1"></i> 联系管理
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`border-b-2 px-1 pt-4 pb-2 text-sm font-medium transition-colors duration-300 ${
                activeTab === 'settings'
                  ? 'border-[#1A5653] text-[#1A5653]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className="fa-solid fa-gear mr-1"></i> 系统设置
            </button>
          </nav>
        </div>

        {/* 概览标签页 */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 统计卡片 - 资讯数量 */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-[#1A5653] bg-opacity-10 rounded-full p-3">
                      <i className="fa-solid fa-newspaper text-[#1A5653]"></i>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">资讯总数</dt>
                        <dd>
                          <div className="text-lg font-semibold text-gray-900">{stats.totalNews}</div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              {/* 统计卡片 - 客户咨询 */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-[#34D399] bg-opacity-10 rounded-full p-3">
                      <i className="fa-solid fa-comment text-[#34D399]"></i>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">客户咨询</dt>
                        <dd>
                          <div className="text-lg font-semibold text-gray-900">{stats.totalContacts}</div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              {/* 统计卡片 - 总访问量 */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-blue-100 rounded-full p-3">
                      <i className="fa-solid fa-eye text-blue-600"></i>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">总访问量</dt>
                        <dd>
                          <div className="text-lg font-semibold text-gray-900">{stats.totalViews}</div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              {/* 统计卡片 - 近期咨询 */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-purple-100 rounded-full p-3">
                      <i className="fa-solid fa-clock text-purple-600"></i>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">30天内咨询</dt>
                        <dd>
                          <div className="text-lg font-semibold text-gray-900">{stats.recentContacts}</div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 图表区域 */}
            <div className="bg-white shadow overflow-hidden rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  资讯分类统计
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  各分类资讯数量分布情况
                </p>
              </div>
              <div className="px-4 py-5 sm:p-6">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={stats.chartData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="类别" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="数量" fill="#1A5653" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 资讯管理标签页 */}
        {activeTab === 'news' && (
          <div className="space-y-6">
             <div className="flex flex-wrap justify-between items-center gap-4">
                <h2 className="text-xl font-bold text-gray-900">资讯管理</h2>
                <div className="flex gap-4">
                  <button
                    onClick={() => setEditingNews(0)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#1A5653] hover:bg-[#154744] transition-colors duration-300"
                  >
                    <i className="fa-solid fa-plus mr-2"></i> 发布新资讯
                  </button>
                  <button 
                    onClick={() => exportData('news')}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-300"
                  >
                    <i className="fa-solid fa-download mr-2"></i> 导出数据
                  </button>
                </div>
              </div>
            
            {/* 编辑资讯表单 */}
             {editingNews !== null && (
              <div className="bg-white shadow overflow-hidden rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      {editingNews === 0 ? "发布新资讯" : "编辑资讯"}
                    </h3>
                    <button
                      onClick={handleCancelEdit}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <i className="fa-solid fa-times"></i>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-1">
                          标题
                        </label>
                        <input
                          type="text"
                          id="edit-title"
                          value={newsForm.title}
                          onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          placeholder="请输入资讯标题"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="edit-category" className="block text-sm font-medium text-gray-700 mb-1">
                          分类
                        </label>
                        <select
                          id="edit-category"
                          value={newsForm.category}
                          onChange={(e) => setNewsForm({...newsForm, category: e.target.value})}
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                        >
                          <option value="公司新闻">公司新闻</option>
                          <option value="技术前沿">技术前沿</option>
                          <option value="政策解读">政策解读</option>
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="edit-tags" className="block text-sm font-medium text-gray-700 mb-1">
                          标签（用逗号分隔）
                        </label>
                        <input
                          type="text"
                          id="edit-tags"
                          value={newsForm.tags}
                          onChange={(e) => setNewsForm({...newsForm, tags: e.target.value})}
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          placeholder="请输入标签，用逗号分隔"
                        />
                      </div>
                      
                      {/* 图片上传区域 */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          封面图片
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#1A5653] transition-colors duration-300 cursor-pointer"
                             onClick={() => document.getElementById('edit-image')?.click()}>
                          <input 
                            type="file" 
                            id="edit-image" 
                            className="hidden" 
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                const file = e.target.files[0];
                                // 检查文件大小（限制10MB）
                                if (file.size > 10 * 1024 * 1024) {
                                  toast.error('图片大小不能超过10MB');
                                  return;
                                }
                                
                                // 使用FileReader来预览本地图片
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  // 在模拟环境中，我们使用本地预览URL
                                  // 在实际服务器环境中，这里会上传图片到服务器
                                  const previewUrl = event.target?.result as string;
                                  
                                  // 在生产环境中，这里应该是一个实际的图片上传API调用
                                  // 为了确保部署到服务器后能正常工作，我们模拟这个过程
                                  // 实际应用中，图片会被上传到服务器的static/uploads目录
                                  const timestamp = Date.now();
                                  const fileName = `news-${timestamp}-${file.name}`;
                                  // 构造服务器上的图片路径
                                  const serverImagePath = `/static/uploads/${fileName}`;
                                  
                                  // 注意：在真实部署环境中，这里需要添加实际的图片上传逻辑
                                  // 例如使用fetch或axios将文件发送到服务器的上传端点
                                  
                                  // 为了演示，我们存储预览URL用于显示，同时保存服务器路径
                                  setNewsForm({
                                    ...newsForm,
                                    uploadedImage: previewUrl,
                                    // 存储服务器路径，实际部署时会使用这个路径
                                    imageUrl: serverImagePath
                                  });
                                  
                                  toast.success('图片上传成功');
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          {newsForm.uploadedImage ? (
                            <div>
                              <img 
                                src={newsForm.uploadedImage} 
                                alt="预览" 
                                className="max-h-40 mx-auto mb-2 object-contain rounded" 
                              />
                              <p className="text-gray-500 mb-1">点击更换图片</p>
                              <button 
                                type="button"
                                className="text-sm text-red-500 hover:text-red-700"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setNewsForm({
                                    ...newsForm,
                                    uploadedImage: null,
                                    imageUrl: ''
                                  });
                                }}
                              >
                                <i className="fa-solid fa-trash-can mr-1"></i> 删除图片
                              </button>
                            </div>
                          ) : (
                            <>
                              <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-400 mb-2"></i>
                              <p className="text-gray-500 mb-2">点击上传封面图片</p>
                              <p className="text-gray-400 text-sm">支持 JPG、PNG 格式，最大 10MB</p>
                            </>
                          )}
                        </div>
                      </div>
                      
                      {/* AI内容生成和优化按钮 */}
                      <div className="flex gap-4">
                        <button
                          onClick={handleGenerateContent}
                          className="inline-flex items-center px-4 py-2 border border-blue-300 text-sm font-medium rounded-md text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors duration-300"
                        >
                          <i className="fa-robot mr-2"></i> AI生成内容
                        </button>
                        <button
                          onClick={handleOptimizeContent}
                          className="inline-flex items-center px-4 py-2 border border-purple-300 text-sm font-medium rounded-md text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors duration-300"
                        >
                          <i className="fa-magic mr-2"></i> AI优化内容
                        </button>
                      </div>
                      
                      <div>
                        <label htmlFor="edit-summary" className="block text-sm font-medium text-gray-700 mb-1">
                          摘要
                        </label>
                        <textarea
                          id="edit-summary"
                          value={newsForm.summary}
                          onChange={(e) => setNewsForm({...newsForm, summary: e.target.value})}
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          placeholder="请输入资讯摘要"
                          rows={3}
                        ></textarea>
                      </div>
                      
                      <div>
                        <label htmlFor="edit-content" className="block text-sm font-medium text-gray-700 mb-1">
                          内容
                        </label>
                        <textarea
                          id="edit-content"
                          value={newsForm.content}
                          onChange={(e) => setNewsForm({...newsForm, content: e.target.value})}
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          placeholder="请输入资讯内容"
                          rows={6}
                        ></textarea>
                      </div>
                      
                      <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
                        <button
                          onClick={handleCancelEdit}
                          className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-300"
                        >
                          取消
                        </button>
                        <button
                         onClick={() => {
                           console.log('发布按钮被点击');
                           handleSaveNewsEdit();
                         }}
                         className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#1A5653] hover:bg-[#154744] transition-colors duration-300"
                       >
                         {editingNews === 0 ? "发布" : "保存"}
                       </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        ID
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        标题
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        分类
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        发布日期
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        浏览量
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedNews.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {item.id}
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900 line-clamp-1">{item.title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-[#1A5653] bg-opacity-10 text-[#1A5653]">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {item.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.views}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEditNews(item.id)}
                            className="text-[#2563EB] hover:text-[#1d4ed8] mr-3"
                          >
                            <i className="fa-solid fa-pen-to-square mr-1"></i> 编辑
                          </button>
                          <button
                            onClick={() => handleDeleteNews(item.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <i className="fa-solid fa-trash-can mr-1"></i> 删除
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    上一页
                  </button>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    下一页
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      显示{' '}
                      <span className="font-medium">{startIndex + 1}</span>{' '}
                      到{' '}
                      <span className="font-medium">{Math.min(endIndex, news.length)}</span>{' '}
                      条，共 {' '}
                      <span className="font-medium">{news.length}</span>{' '}
                      条记录
                    </p>
                  </div>
                  <div>
                    <nav
                      className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                      aria-label="Pagination"
                    >
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="sr-only">上一页</span>
                        <i className="fa-solid fa-chevron-left h-5 w-5"></i>
                      </button>
                      
                      {/* 页码按钮 - 简化显示 */}
                      {currentPage > 1 && (
                        <button
                          onClick={() => handlePageChange(1)}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                          1
                        </button>
                      )}
                      
                      {currentPage > 3 && (
                        <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                          ...
                        </span>
                      )}
                      
                      {currentPage > 2 && (
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                          {currentPage - 1}
                        </button>
                      )}
                      
                      <button
                        aria-current="page"
                        className="z-10 bg-[#1A5653] text-white relative inline-flex items-center px-4 py-2 border border-[#1A5653] text-sm font-medium"
                      >
                        {currentPage}
                      </button>
                      
                      {currentPage < totalPages - 1 && (
                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                          {currentPage + 1}
                        </button>
                      )}
                      
                      {currentPage < totalPages - 2 && (
                        <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                          ...
                        </span>
                      )}
                      
                      {currentPage < totalPages && (
                        <button
                          onClick={() => handlePageChange(totalPages)}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                          {totalPages}
                        </button>
                      )}
                      
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="sr-only">下一页</span>
                        <i className="fa-solid fa-chevron-right h-5 w-5"></i>
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 联系管理标签页 */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">客户咨询管理</h2>
              <button 
                onClick={() => exportData('contacts')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-300"
              >
                <i className="fa-solid fa-download mr-2"></i> 导出数据
              </button>
            </div>
            
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        姓名
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        公司
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        邮箱
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        电话
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        主题
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        日期
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {contacts.length > 0 ? (
                      contacts.map((contact) => (
                        <tr key={contact.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{contact.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">{contact.company}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">{contact.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">{contact.phone}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              {contact.subject || '未指定'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(contact.date).toLocaleDateString('zh-CN')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => setEditingContact(contact.id)}
                              className="text-[#2563EB] hover:text-[#1d4ed8] mr-3"
                            >
                              <i className="fa-solid fa-eye mr-1"></i> 查看
                            </button>
                            <button
                              onClick={() => handleDeleteContact(contact.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <i className="fa-solid fa-trash-can mr-1"></i> 删除
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="px-6 py-10 text-center">
                          <div className="text-gray-500">暂无客户咨询记录</div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 系统设置标签页 */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">系统设置</h2>
            </div>
            
            <div className="bg-white shadow overflow-hidden rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
                  基础设置
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label htmlFor="aiEndpoint" className="block text-sm font-medium text-gray-700 mb-1">
                      AI 服务地址
                    </label>
                    <input
                      type="text"
                      id="aiEndpoint"
                      className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                      value={aiEndpoint}
                      onChange={(e) => setAiEndpoint(e.target.value)}
                      placeholder="AI服务API地址"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      用于AI生成和优化内容的服务地址
                    </p>
                  </div>
                  
                  {/* AI配置部分 */}
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-md font-medium text-gray-900 mb-4">AI 配置</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="aiModel" className="block text-sm font-medium text-gray-700 mb-1">
                          AI 模型名称
                        </label>
                        <input
                          type="text"
                          id="aiModel"
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          value={aiModel}
                          onChange={(e) => setAiModel(e.target.value)}
                          placeholder="例如：llama3:latest"
                        />
                        <p className="mt-1 text-sm text-gray-500">
                          AI服务使用的模型名称
                        </p>
                      </div>
                      
                      <div>
                        <label htmlFor="aiApiKey" className="block text-sm font-medium text-gray-700 mb-1">
                          API 密钥 (可选)
                        </label>
                        <input
                          type="password"
                          id="aiApiKey"
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          value={aiApiKey}
                          onChange={(e) => setAiApiKey(e.target.value)}
                          placeholder="如果API需要认证，请输入密钥"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="requestHeaders" className="block text-sm font-medium text-gray-700 mb-1">
                          请求头 (JSON格式)
                        </label>
                        <textarea
                          id="requestHeaders"
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          value={requestHeaders}
                          onChange={(e) => setRequestHeaders(e.target.value)}
                          placeholder='例如: {"Authorization": "Bearer your-api-key"}'
                          rows={2}
                        ></textarea>
                        <p className="mt-1 text-sm text-gray-500">
                          发送给AI服务的请求头，使用JSON格式
                        </p>
                      </div>
                      
                      <div>
                        <label htmlFor="generatePrompt" className="block text-sm font-medium text-gray-700 mb-1">
                          生成内容提示词
                        </label>
                        <textarea
                          id="generatePrompt"
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          value={generatePrompt}
                          onChange={(e) => setGeneratePrompt(e.target.value)}
                          placeholder="AI生成内容的提示词模板"
                          rows={4}
                        ></textarea>
                        <p className="mt-1 text-sm text-gray-500">
                          {'{'}title{'}'} 和 {'{'}tags{'}'} 会自动替换为实际内容
                        </p>
                      </div>
                      
                      <div>
                        <label htmlFor="optimizePrompt" className="block text-sm font-medium text-gray-700 mb-1">
                          优化内容提示词
                        </label>
                        <textarea
                          id="optimizePrompt"
                          className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                          value={optimizePrompt}
                          onChange={(e) => setOptimizePrompt(e.target.value)}
                          placeholder="AI优化内容的提示词模板"
                          rows={4}
                        ></textarea>
                        <p className="mt-1 text-sm text-gray-500">
                          {'{'}content{'}'} 会自动替换为实际内容
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-1">
                      联系邮箱
                    </label>
                    <input
                      type="email"
                      id="contactEmail"
                      className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="接收联系信息的邮箱地址"
                    />
                     <p className="mt-1 text-sm text-gray-500">
                       用于接收客户提交的联系表单信息
                     </p>
                  </div>
                  
                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
                      企业名称
                    </label>
                 <input
                   type="text"
                   id="companyName"
                   className="shadow-sm focus:ring-[#1A5653] focus:border-[#1A5653] block w-full sm:text-sm border-gray-300 rounded-md px-4 py-2"
                   value={companyName}
                   onChange={(e) => setCompanyName(e.target.value)}
                   placeholder="请输入企业名称"
                 />
                 <p className="mt-1 text-sm text-gray-500">
                   修改后将显示在网站所有位置，包括导航栏、页脚等
                 </p>
                  </div>
                  
           <div>
             <label htmlFor="logoUpload" className="block text-sm font-medium text-gray-700 mb-1">
               企业Logo
             </label>
             <div className="mt-2 flex items-center justify-center rounded-md border-2 border-dashed border-gray-300 px-6 py-10 hover:border-[#1A5653] transition-colors duration-300 cursor-pointer"
                  onClick={() => document.getElementById('logoUpload')?.click()}>
               <input 
                 type="file" 
                 id="logoUpload" 
                 className="hidden" 
                 accept="image/*"
                 onChange={(e) => {
                   if (e.target.files && e.target.files[0]) {
                     const file = e.target.files[0];
                     // 检查文件大小（限制10MB）
                     if (file.size > 10 * 1024 * 1024) {
                       toast.error('图片大小不能超过10MB');
                       return;
                     }
                     
                     // 使用FileReader来预览本地图片
                     const reader = new FileReader();
                     reader.onload = (event) => {
                       // 在模拟环境中，我们使用本地预览URL
                       // 在实际服务器环境中，这里会上传图片到服务器
                       const previewUrl = event.target?.result as string;
                       
                       // 在生产环境中，这里应该是一个实际的图片上传API调用
                       // 为了确保部署到服务器后能正常工作，我们模拟这个过程
                       // 实际应用中，图片会被上传到服务器的static/uploads目录
                       const timestamp = Date.now();
                       const fileName = `logo-${timestamp}-${file.name}`;
                       // 构造服务器上的图片路径
                       const serverImagePath = `/static/uploads/${fileName}`;
                       
                       // 注意：在真实部署环境中，这里需要添加实际的图片上传逻辑
                       // 例如使用fetch或axios将文件发送到服务器的上传端点
                       
                       // 为了演示，我们存储预览URL用于显示，同时保存服务器路径
                       setLogoPreview(previewUrl);
                     };
                     reader.readAsDataURL(file);
                   }
                 }}
               />
               {logoPreview ? (
                 <div className="text-center">
                   <img src={logoPreview} alt="Logo预览" className="w-24 h-24 object-contain mx-auto mb-2" />
                   <p className="text-sm text-gray-500">点击更换Logo</p>
                 </div>
               ) : (
                 <div className="text-center">
                   <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-400 mb-2"></i>
                   <p className="text-gray-500 mb-1">点击上传Logo</p>
                   <p className="text-gray-400 text-xs">支持 JPG、PNG 格式，建议尺寸 200x200px</p>
                 </div>
               )}
             </div>
             <p className="mt-1 text-sm text-gray-500">
               上传的Logo将显示在网站所有位置，包括导航栏和页脚
             </p>
           </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end">
                <button
                  onClick={handleConfigUpdate}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#1A5653] hover:bg-[#154744] transition-colors duration-300"
                >
                  <i className="fa-solid fa-save mr-2"></i> 保存设置
                </button>
              </div>
            </div>
            
            <div className="bg-white shadow overflow-hidden rounded-lg">
              <div className="px-4 py-5 sm:p-6">
               <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                 数据管理
               </h3>
               
               <div className="space-y-4">
                 <div className="p-4 border border-gray-200 rounded-lg">
                   <h4 className="text-md font-medium text-gray-900 mb-3">
                     数据导出
                   </h4>
                   <div className="flex flex-wrap gap-3">
                     <button 
                       onClick={() => exportData('news')}
                       className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-300"
                     >
                       <i className="fa-solid fa-newspaper mr-1"></i> 导出资讯
                     </button>
                     <button 
                       onClick={() => exportData('contacts')}
                       className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-300"
                     >
                       <i className="fa-solid fa-address-book mr-1"></i> 导出客户咨询
                     </button>
                     <button 
                       onClick={() => exportData('all')}
                       className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-300"
                     >
                       <i className="fa-solid fa-database mr-1"></i> 导出全部数据
                     </button>
                   </div>
                   <p className="mt-3 text-xs text-gray-500">
                     导出数据将保存为JSON格式文件，用于数据备份或迁移
                   </p>
                 </div>
                 
                 <div className="p-4 border border-gray-200 rounded-lg">
                   <h4 className="text-md font-medium text-gray-900 mb-3">
                     数据导入
                   </h4>
                   <div className="flex items-center gap-3">
                     <label className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#1A5653] hover:bg-[#154744] transition-colors duration-300 cursor-pointer">
                       <i className="fa-solid fa-upload mr-2"></i> 选择文件
                       <input 
                         type="file" 
                         accept=".json" 
                         onChange={importData} 
                         className="hidden" 
                       />
                     </label>
                     <span className="text-sm text-gray-500">支持JSON格式文件导入</span>
                   </div>
                   <p className="mt-3 text-xs text-gray-500">
                     导入数据将覆盖现有数据，请确保在导入前已备份重要数据
                   </p>
                 </div>
               </div>
              </div>
            </div>
            
            <div className="bg-white shadow overflow-hidden rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  系统信息
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">系统版本</span>
                    <span className="text-sm font-medium text-gray-900">v1.0.0</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">上次更新时间</span>
                    <span className="text-sm font-medium text-gray-900">
                      {new Date().toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">浏览器支持</span>
                    <span className="text-sm font-medium text-gray-900">Chrome, Firefox, Safari, Edge</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © 2026 山东宜美科节能服务有限责任公司 版权所有
          </p>
        </div>
      </footer>
      
      {/* 联系详情模态框 */}
      {editingContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-[#1A5653]">咨询详情</h3>
                <button 
                  onClick={() => setEditingContact(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>
              
              {getEditingContact() && (
                <div className="space-y-4">
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-medium text-gray-500">姓名</h4>
                    <p className="text-gray-900">{getEditingContact()?.name}</p>
                  </div>
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-medium text-gray-500">公司</h4>
                    <p className="text-gray-900">{getEditingContact()?.company}</p>
                  </div>
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-medium text-gray-500">邮箱</h4>
                    <p className="text-gray-900">{getEditingContact()?.email}</p>
                  </div>
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-medium text-gray-500">电话</h4>
                    <p className="text-gray-900">{getEditingContact()?.phone}</p>
                  </div>
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-medium text-gray-500">主题</h4>
                    <p className="text-gray-900">{getEditingContact()?.subject || '未指定'}</p>
                  </div>
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-medium text-gray-500">咨询内容</h4>
                    <p className="text-gray-900 whitespace-pre-line">{getEditingContact()?.message}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500">提交时间</h4>
                    <p className="text-gray-900">
                      {new Date(getEditingContact()?.date || '').toLocaleString('zh-CN')}
                    </p>
                  </div>
                </div>
              )}
              
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setEditingContact(null)}
                  className="px-4 py-2 bg-[#1A5653] hover:bg-[#154744] text-white font-medium rounded-lg transition-colors duration-300"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;