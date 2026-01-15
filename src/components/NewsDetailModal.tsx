import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NewsDetailModalProps {
  news: any;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ news, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-64">
            <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover rounded-t-xl" />
            <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"><i className="fa-solid fa-xmark"></i></button>
          </div>
          
          <div className="p-8">
            <div className="inline-block bg-[#1A5653] bg-opacity-10 text-[#1A5653] px-3 py-1 rounded-full text-sm font-medium mb-4">{news.category}</div>
            <h2 className="text-3xl font-bold text-[#1A5653] mb-6">{news.title}</h2>
            
            <div className="flex items-center text-gray-500 text-sm mb-8">
              <div className="mr-6">{news.date}</div>
              <div>{news.views} 阅读</div>
            </div>
            
            {/* 渲染 HTML 内容 */}
            <div 
              className="prose max-w-none text-gray-700 mb-8"
              dangerouslySetInnerHTML={{ __html: news.content }} 
            />
            
            <div className="flex flex-wrap gap-2 mb-8 pt-6 border-t border-gray-100">
              {news.tags.map((tag: string, index: number) => (
                <span key={index} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{tag}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};