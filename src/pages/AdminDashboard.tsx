import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/authContext';
import { contactService, newsService } from '../services/dataService';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ReactQuill from 'react-quill'; 
import 'react-quill/dist/quill.snow.css';

const AdminDashboard: React.FC = () => {
  const { isAuthenticated, logout, config, updateConfig } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // 数据列表
  const [contacts, setContacts] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  
  // 系统设置 State (用于表单绑定)
  const [formConfig, setFormConfig] = useState(config);

  // 编辑状态
  const [editingNews, setEditingNews] = useState<number | null>(null);
  const [editingContact, setEditingContact] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [newsForm, setNewsForm] = useState({
    title: '', summary: '', content: '', category: '公司新闻', tags: '', imageUrl: '', uploadedImage: null as string | null
  });

  // 1. 监听 config 变化，实现数据回显 (关键!)
  useEffect(() => {
    if (config) {
      setFormConfig(config);
    }
  }, [config]);

  // 2. 加载列表数据
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }
    const fetchData = async () => {
      try {
        const [cData, nData] = await Promise.all([
          contactService.getAllContacts(),
          newsService.getAllNews()
        ]);
        setContacts(cData);
        setNews(nData);
      } catch (e) {
        console.error(e);
      }
    };
    fetchData();
  }, [isAuthenticated, navigate]);

  // --- 处理函数 ---

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  // 保存系统配置
  const handleSaveConfig = async () => {
    try {
      await updateConfig(formConfig);
      toast.success('系统设置已保存');
    } catch (e) {
      toast.error('保存失败');
    }
  };

  // 统一的配置输入处理
  const handleConfigChange = (key: string, value: string) => {
    setFormConfig(prev => ({ ...prev, [key]: value }));
  };

  // AI 调用
  const handleGenerateContent = async () => {
    if (!newsForm.title) { toast.error('请先输入标题'); return; }
    setIsAiLoading(true);
    try {
      const prompt = (formConfig.generatePrompt || '请写一篇关于 {title} 的新闻，标签为 {tags}').replace('{title}', newsForm.title).replace('{tags}', newsForm.tags);
      const content = await newsService.generateContent(prompt);
      setNewsForm(prev => ({ ...prev, content, summary: content.substring(0, 100) + '...' }));
      toast.success('AI 生成成功');
    } catch (error) {
      toast.error('AI 生成失败，请检查服务地址');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleOptimizeContent = async () => {
    if (!newsForm.content) { toast.error('无内容可优化'); return; }
    setIsAiLoading(true);
    try {
      const prompt = (formConfig.optimizePrompt || '优化内容：\n{content}').replace('{content}', newsForm.content);
      const content = await newsService.generateContent(prompt);
      setNewsForm(prev => ({ ...prev, content }));
      toast.success('AI 优化成功');
    } catch (error) {
      toast.error('AI 优化失败');
    } finally {
      setIsAiLoading(false);
    }
  };

  // 资讯保存
  const handleSaveNews = async (status: 'draft' | 'published') => {
    if (editingNews === null) return;
    const data: any = {
      ...newsForm,
      tags: newsForm.tags.split(',').map(t => t.trim()).filter(Boolean),
      imageUrl: newsForm.imageUrl || "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=News&sign=default",
      status
    };

    try {
      if (editingNews === 0) {
        data.date = new Date().toISOString().split('T')[0];
        const res = await newsService.addNews(data);
        if (status === 'draft') setEditingNews(res.id);
      } else {
        await newsService.updateNews(editingNews, data);
      }
      toast.success(status === 'published' ? '已发布' : '草稿已保存');
      // 刷新列表
      const nData = await newsService.getAllNews();
      setNews(nData);
      if (status === 'published') setEditingNews(null);
    } catch (e) {
      toast.error('操作失败');
    }
  };

  // 辅助函数
  const handleEditNews = async (id: number) => {
    if (id === 0) {
      setNewsForm({ title: '', summary: '', content: '', category: '公司新闻', tags: '', imageUrl: '', uploadedImage: null });
    } else {
      const item = await newsService.getNewsById(id);
      if (item) setNewsForm({ ...item, tags: item.tags.join(','), uploadedImage: null });
    }
    setEditingNews(id);
  };
  const handleDeleteNews = async (id: number) => {
    if(window.confirm('确认删除?')) { await newsService.deleteNews(id); setNews(await newsService.getAllNews()); }
  };
  
  const stats = { totalNews: news.length, totalContacts: contacts.length, chartData: [] };
  const paginatedNews = news.slice((currentPage-1)*itemsPerPage, currentPage*itemsPerPage);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow h-16 flex justify-between items-center px-8">
         <div className="font-bold text-lg text-[#1A5653]">宜美科后台</div>
         <button onClick={handleLogout}>退出</button>
      </header>
      <main className="p-8 max-w-7xl mx-auto">
        <div className="flex gap-4 border-b mb-6">
           {['overview', 'news', 'contacts', 'settings'].map(t => (
             <button key={t} onClick={()=>setActiveTab(t)} className={`pb-2 border-b-2 ${activeTab===t?'border-[#1A5653] text-[#1A5653]':'border-transparent'}`}>
                {t==='overview'?'概览':t==='news'?'资讯':t==='contacts'?'咨询':'设置'}
             </button>
           ))}
        </div>

        {/* 概览 */}
        {activeTab === 'overview' && (
           <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded shadow">资讯总数: {stats.totalNews}</div>
              <div className="bg-white p-6 rounded shadow">咨询总数: {stats.totalContacts}</div>
           </div>
        )}

        {/* 资讯 */}
        {activeTab === 'news' && (
           <div>
             {!editingNews ? (
                <div>
                   <button onClick={()=>setEditingNews(0)} className="bg-[#1A5653] text-white px-4 py-2 rounded mb-4">发布新资讯</button>
                   <div className="bg-white rounded shadow">
                      {paginatedNews.map(n => (
                        <div key={n.id} className="flex justify-between p-4 border-b">
                           <div>{n.title} <span className="text-xs bg-gray-200 px-1 rounded">{n.status==='published'?'已发布':'草稿'}</span></div>
                           <div>
                              <button onClick={()=>handleEditNews(n.id)} className="text-blue-600 mr-2">编辑</button>
                              <button onClick={()=>handleDeleteNews(n.id)} className="text-red-600">删除</button>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             ) : (
                <div className="bg-white p-6 rounded shadow space-y-4">
                   <div className="flex justify-between"><h3 className="font-bold">编辑资讯</h3><button onClick={()=>setEditingNews(null)}>关闭</button></div>
                   <input value={newsForm.title} onChange={e=>setNewsForm({...newsForm, title:e.target.value})} className="w-full border p-2 rounded" placeholder="标题"/>
                   <div className="grid grid-cols-2 gap-4">
                      <select value={newsForm.category} onChange={e=>setNewsForm({...newsForm, category:e.target.value})} className="border p-2 rounded"><option>公司新闻</option><option>技术前沿</option></select>
                      <input value={newsForm.tags} onChange={e=>setNewsForm({...newsForm, tags:e.target.value})} className="border p-2 rounded" placeholder="标签"/>
                   </div>
                   
                   {/* Logo上传 */}
                   <div className="border-2 border-dashed p-4 text-center cursor-pointer" onClick={()=>document.getElementById('imgUpload')?.click()}>
                      <input id="imgUpload" type="file" hidden onChange={async e=>{
                         if(e.target.files?.[0]) {
                            const url = await newsService.uploadImage(e.target.files[0]);
                            setNewsForm({...newsForm, imageUrl: url});
                         }
                      }}/>
                      {newsForm.imageUrl ? <img src={newsForm.imageUrl} className="h-32 mx-auto"/> : '上传封面图'}
                   </div>

                   <div className="flex gap-2">
                      <button onClick={handleGenerateContent} disabled={isAiLoading} className="border px-3 py-1 rounded bg-blue-50 text-blue-600">{isAiLoading?'生成中...':'AI生成'}</button>
                      <button onClick={handleOptimizeContent} disabled={isAiLoading} className="border px-3 py-1 rounded bg-purple-50 text-purple-600">{isAiLoading?'优化中...':'AI优化'}</button>
                   </div>

                   <textarea value={newsForm.summary} onChange={e=>setNewsForm({...newsForm, summary:e.target.value})} className="w-full border p-2 rounded" placeholder="摘要" rows={2}/>
                   
                   <div className="h-80 mb-12">
                      <ReactQuill theme="snow" value={newsForm.content} onChange={c => setNewsForm({...newsForm, content: c})} className="h-full"/>
                   </div>

                   <div className="flex justify-end gap-3 pt-4 border-t">
                      <button onClick={()=>setEditingNews(null)} className="border px-4 py-2 rounded">取消</button>
                      <button onClick={()=>handleSaveNews('draft')} className="bg-blue-600 text-white px-4 py-2 rounded">保存草稿</button>
                      <button onClick={()=>handleSaveNews('published')} className="bg-[#1A5653] text-white px-4 py-2 rounded">立即发布</button>
                   </div>
                </div>
             )}
           </div>
        )}

        {/* 联系 */}
        {activeTab === 'contacts' && (
           <div className="bg-white rounded shadow">
              {contacts.map(c => (
                 <div key={c.id} className="p-4 border-b flex justify-between">
                    <div>{c.name} - {c.message}</div>
                    <button onClick={()=>handleDeleteContact(c.id)} className="text-red-600">删除</button>
                 </div>
              ))}
           </div>
        )}

        {/* 系统设置 */}
        {activeTab === 'settings' && (
           <div className="bg-white p-6 rounded shadow space-y-6">
              <div>
                 <h3 className="font-bold border-b pb-2 mb-4">基础信息</h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm">企业名称</label><input value={formConfig.companyName} onChange={e=>handleConfigChange('companyName', e.target.value)} className="w-full border p-2 rounded"/></div>
                    <div><label className="block text-sm">联系邮箱</label><input value={formConfig.contactEmail} onChange={e=>handleConfigChange('contactEmail', e.target.value)} className="w-full border p-2 rounded"/></div>
                    <div><label className="block text-sm">联系电话</label><input value={formConfig.contactPhone} onChange={e=>handleConfigChange('contactPhone', e.target.value)} className="w-full border p-2 rounded"/></div>
                    <div><label className="block text-sm">联系地址</label><input value={formConfig.contactAddress} onChange={e=>handleConfigChange('contactAddress', e.target.value)} className="w-full border p-2 rounded"/></div>
                 </div>
                 <div className="mt-4">
                    <label className="block text-sm mb-2">企业 Logo</label>
                    <div className="border p-4 rounded cursor-pointer text-center" onClick={()=>document.getElementById('logoUpload')?.click()}>
                       <input id="logoUpload" type="file" hidden onChange={async e=>{
                          if(e.target.files?.[0]) {
                             const url = await newsService.uploadImage(e.target.files[0]);
                             handleConfigChange('logoUrl', url);
                             toast.success('Logo已上传，请保存');
                          }
                       }}/>
                       {formConfig.logoUrl ? <img src={formConfig.logoUrl} className="h-16 mx-auto"/> : '点击上传 Logo'}
                    </div>
                 </div>
              </div>

              <div>
                 <h3 className="font-bold border-b pb-2 mb-4">AI 配置</h3>
                 <div className="space-y-4">
                    <div><label className="block text-sm">服务地址</label><input value={formConfig.aiEndpoint} onChange={e=>handleConfigChange('aiEndpoint', e.target.value)} className="w-full border p-2 rounded" placeholder="http://.../api/generate"/></div>
                    <div className="grid grid-cols-2 gap-4">
                       <div><label className="block text-sm">模型名称</label><input value={formConfig.aiModel} onChange={e=>handleConfigChange('aiModel', e.target.value)} className="w-full border p-2 rounded"/></div>
                       <div><label className="block text-sm">API Key</label><input type="password" value={formConfig.aiApiKey} onChange={e=>handleConfigChange('aiApiKey', e.target.value)} className="w-full border p-2 rounded"/></div>
                    </div>
                    <div><label className="block text-sm">生成提示词</label><textarea value={formConfig.generatePrompt} onChange={e=>handleConfigChange('generatePrompt', e.target.value)} className="w-full border p-2 rounded" rows={2}/></div>
                    <div><label className="block text-sm">优化提示词</label><textarea value={formConfig.optimizePrompt} onChange={e=>handleConfigChange('optimizePrompt', e.target.value)} className="w-full border p-2 rounded" rows={2}/></div>
                 </div>
              </div>

              <div className="text-right pt-4 border-t">
                 <button onClick={handleSaveConfig} className="bg-[#1A5653] text-white px-6 py-2 rounded">保存设置</button>
              </div>
           </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;