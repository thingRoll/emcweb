import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { NewsCard } from "@/components/NewsCard";
import { NewsFilter } from "@/components/NewsFilter";
import { NewsDetailModal } from "@/components/NewsDetailModal";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";
import { newsService, userService } from "@/services/dataService";
import { News as NewsType } from "@/services/dataService";

// 资讯类别
const categories = ["全部", "公司新闻", "技术前沿", "政策解读"];

// 排序选项
const sortOptions = [
  { label: "最新发布", value: "newest" },
  { label: "最热阅读", value: "hottest" }
];

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [selectedSort, setSelectedSort] = useState("newest");
  const [filteredNews, setFilteredNews] = useState<NewsType[]>([]);
  const [selectedNews, setSelectedNews] = useState<NewsType | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { isAuthenticated, setIsAuthenticated, setUserRole, config } = useContext(AuthContext);
  // 添加分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9); // 每页显示9条

  // 加载和过滤资讯
  useEffect(() => {
    loadNews();
  }, [selectedCategory, selectedSort, currentPage]);

  // 加载资讯数据
  const loadNews = () => {
    let allNews = newsService.getAllNews();
    
    // 按类别过滤
    if (selectedCategory !== "全部") {
      allNews = allNews.filter(news => news.category === selectedCategory);
    }
    
    // 排序
    if (selectedSort === "newest") {
      allNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (selectedSort === "hottest") {
      allNews.sort((a, b) => b.views - a.views);
    }
    
    setFilteredNews(allNews);
  };

  // 打开资讯详情
  const openNewsDetail = (news: NewsType) => {
    // 增加阅读量
    newsService.incrementViews(news.id);
    // 重新加载数据以显示更新的阅读量
    loadNews();
    // 更新选中的新闻对象
    setSelectedNews(newsService.getNewsById(news.id) || news);
    setModalOpen(true);
  };
  
  // 处理分页变化
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
      // 滚动到页面顶部
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  // 计算分页数据
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedNews = filteredNews.slice(startIndex, endIndex);



  return (
    <div className="w-full">
      {/* 页面标题 */}
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">每日资讯</h1>
          <p className="text-xl text-gray-100">建筑能源节能领域的最新动态和技术前沿</p>
        </div>
      </section>

       {/* 资讯筛选 */}
      <section className="py-6 bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <NewsFilter 
              categories={categories} 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory}
              sortOptions={sortOptions}
              selectedSort={selectedSort}
              onSelectSort={setSelectedSort}
            />
          </div>
        </div>
      </section>





      {/* 资讯列表 */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A5653] mb-4">
              {selectedCategory === "全部" ? "最新资讯" : selectedCategory}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              每日更新建筑能源节能领域的最新动态、技术前沿和政策解读，为您提供有价值的行业资讯。
            </p>
          </div>
          
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -5, 
                  transition: { duration: 0.2 }
                }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => openNewsDetail(news)}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={news.imageUrl} 
                    alt={news.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-block bg-[#1A5653] bg-opacity-10 text-[#1A5653] px-3 py-1 rounded-full text-sm font-medium">
                      {news.category}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <i className="fa-solid fa-eye mr-1"></i>
                      <span>{news.views}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#1A5653] mb-3 line-clamp-2">{news.title}</h3>
                  <p className="text-gray-600 line-clamp-3 mb-4">{news.summary}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-gray-500 text-sm">
                      {news.date}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {news.tags.slice(0, 2).map((tag: string, tagIndex: number) => (
                        <span key={tagIndex} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                      {news.tags.length > 2 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          +{news.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredNews.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm mt-8">
              <i className="fa-solid fa-newspaper text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-medium text-gray-500 mb-2">暂无资讯</h3>
              <p className="text-gray-400">该类别下暂无相关资讯，请选择其他类别查看。</p>
            </div>
          )}
          
           {/* 分页 */}
           {filteredNews.length > 0 && totalPages > 1 && (
             <div className="flex justify-center mt-12">
               <nav className="flex items-center space-x-1">
                 <button 
                   onClick={() => handlePageChange(currentPage - 1)}
                   disabled={currentPage === 1}
                   className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                   <i className="fa-solid fa-chevron-left"></i>
                 </button>
                 
                 {/* 首页按钮 */}
                 {currentPage > 3 && (
                   <button 
                     onClick={() => handlePageChange(1)}
                     className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                   >
                     1
                   </button>
                 )}
                 
                 {/* 省略号 */}
                 {currentPage > 4 && (
                   <span className="px-2 text-gray-500">...</span>
                 )}
                 
                 {/* 前一页 */}
                 {currentPage > 1 && (
                   <button 
                     onClick={() => handlePageChange(currentPage - 1)}
                     className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                   >
                     {currentPage - 1}
                   </button>
                 )}
                 
                 {/* 当前页 */}
                 <button className="px-4 py-2 border border-[#1A5653] bg-[#1A5653] text-white rounded-lg hover:bg-[#154744] transition-colors duration-300">
                   {currentPage}
                 </button>
                 
                 {/* 后一页 */}
                 {currentPage < totalPages && (
                   <button 
                     onClick={() => handlePageChange(currentPage + 1)}
                     className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                   >
                     {currentPage + 1}
                   </button>
                 )}
                 
                 {/* 省略号 */}
                 {currentPage < totalPages - 3 && (
                   <span className="px-2 text-gray-500">...</span>
                 )}
                 
                 {/* 末页按钮 */}
                 {currentPage < totalPages - 2 && (
                   <button 
                     onClick={() => handlePageChange(totalPages)}
                     className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                   >
                     {totalPages}
                   </button>
                 )}
                 
                 <button 
                   onClick={() => handlePageChange(currentPage + 1)}
                   disabled={currentPage === totalPages}
                   className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-300"
                 >
                   <i className="fa-solid fa-chevron-right"></i>
                 </button>
               </nav>
             </div>
           )}
           
           {/* 分页信息 */}
           {filteredNews.length > 0 && (
             <div className="text-center mt-4 text-sm text-gray-500">
               显示 {startIndex + 1} 到 {Math.min(endIndex, filteredNews.length)} 条，共 {filteredNews.length} 条记录
             </div>
           )}
        </div>
      </section>

      {/* 资讯详情模态框 */}
      {modalOpen && selectedNews && (
        <NewsDetailModal 
          news={selectedNews} 
          onClose={() => setModalOpen(false)} 
        />
      )}
    </div>
  );
}