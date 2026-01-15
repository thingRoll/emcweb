import React from "react";
import { useNavigate } from "react-router-dom";

interface NewsProps {
  news: {
    id: number;
    title: string;
    summary: string;
    date: string;
    imageUrl: string;
  };
}

export const NewsPreview: React.FC<NewsProps> = ({ news }) => {
  const navigate = useNavigate();
  
  const handleReadFullArticle = () => {
    // 导航到新闻详情页面
    navigate('/news');
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300">
      <div className="h-48 overflow-hidden">
        <img 
          src={news.imageUrl} 
          alt={news.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div><div className="p-6">
        <div className="text-gray-500 text-sm mb-3">
          {news.date}
        </div>
        <h3 className="text-xl font-bold text-[#1A5653] mb-3 line-clamp-2">{news.title}</h3>
        <p className="text-gray-600 line-clamp-3 mb-4">{news.summary}</p>
                <button
                  onClick={handleReadFullArticle}
                  className="inline-flex items-center text-[#1A5653] font-medium hover:text-[#154744] transition-colors duration-300"
                >
                  阅读全文
                  <i className="fa-solid fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform duration-300"></i>
                </button>
      </div>
    </div>
  );
};