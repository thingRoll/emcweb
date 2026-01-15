import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NewsFilter } from "@/components/NewsFilter";
import { NewsDetailModal } from "@/components/NewsDetailModal";
import { newsService } from "@/services/dataService";
import { News as NewsType } from "@/services/dataService";

const categories = ["全部", "公司新闻", "技术前沿", "政策解读"];
const sortOptions = [{ label: "最新发布", value: "newest" }, { label: "最热阅读", value: "hottest" }];

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [selectedSort, setSelectedSort] = useState("newest");
  const [filteredNews, setFilteredNews] = useState<NewsType[]>([]);
  const [selectedNews, setSelectedNews] = useState<NewsType | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(9);

  useEffect(() => { loadNews(); }, [selectedCategory, selectedSort, currentPage]);

  const loadNews = async () => {
    let allNews = await newsService.getAllNews();
    
    // 【关键修改】只显示已发布的资讯
    allNews = allNews.filter(news => news.status === 'published');
    
    if (selectedCategory !== "全部") {
      allNews = allNews.filter(news => news.category === selectedCategory);
    }
    
    if (selectedSort === "newest") {
      allNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (selectedSort === "hottest") {
      allNews.sort((a, b) => b.views - a.views);
    }
    
    setFilteredNews(allNews);
  };

  const openNewsDetail = async (news: NewsType) => {
    await newsService.incrementViews(news.id);
    loadNews();
    const updatedNews = await newsService.getNewsById(news.id);
    setSelectedNews(updatedNews || news);
    setModalOpen(true);
  };
  
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedNews = filteredNews.slice(startIndex, endIndex);

  return (
    <div className="w-full">
      <section className="bg-[#1A5653] text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">每日资讯</h1>
          <p className="text-xl">行业最新动态</p>
        </div>
      </section>

      <section className="py-6 bg-white sticky top-0 z-10 border-b">
        <div className="container mx-auto px-4">
            <NewsFilter 
              categories={categories} 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory}
              sortOptions={sortOptions}
              selectedSort={selectedSort}
              onSelectSort={setSelectedSort}
            />
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform"
                onClick={() => openNewsDetail(news)}
              >
                <div className="h-48 overflow-hidden">
                  <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover"/>
                </div>
                <div className="p-6">
                  <div className="flex justify-between mb-3 text-sm">
                    <span className="text-[#1A5653] bg-[#1A5653] bg-opacity-10 px-2 py-1 rounded">{news.category}</span>
                    <span className="text-gray-500"><i className="fa-solid fa-eye mr-1"></i>{news.views}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">{news.title}</h3>
                  <p className="text-gray-600 line-clamp-3 mb-4">{news.summary}</p>
                  <div className="text-gray-500 text-sm">{news.date}</div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredNews.length === 0 && <div className="text-center py-16 text-gray-500">暂无资讯</div>}
          
           {totalPages > 1 && (
             <div className="flex justify-center mt-12 gap-2">
                 <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="px-4 py-2 border rounded disabled:opacity-50">上一页</button>
                 <button className="px-4 py-2 bg-[#1A5653] text-white rounded">{currentPage}</button>
                 <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="px-4 py-2 border rounded disabled:opacity-50">下一页</button>
             </div>
           )}
        </div>
      </section>

      {modalOpen && selectedNews && <NewsDetailModal news={selectedNews} onClose={() => setModalOpen(false)} />}
    </div>
  );
}