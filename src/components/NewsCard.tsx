import React from "react";

interface NewsCardProps {
  news: {
    id: number;
    title: string;
    summary: string;
    date: string;
    category: string;
    imageUrl: string;
    views: number;
  };
  onClick: (news: any) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300"
      onClick={() => onClick(news)}
    >
      <div className="h-48 overflow-hidden">
        <img 
          src={news.imageUrl} 
          alt={news.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
        <div className="text-gray-500 text-sm">
          {news.date}
        </div>
      </div>
    </div>
  );
};