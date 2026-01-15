import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CaseDetailModalProps {
  caseItem: any;
  onClose: () => void;
}

export const CaseDetailModal: React.FC<CaseDetailModalProps> = ({ caseItem, onClose }) => {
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
          className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-80">
            <img 
              src={caseItem.imageUrl} 
              alt={caseItem.title} 
              className="w-full h-full object-cover rounded-t-xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors duration-300 z-10"
              aria-label="关闭"
            >
              <i className="fa-solid fa-xmark text-gray-700"></i>
            </button>
          </div>
          
          <div className="p-8">
            <div className="inline-block bg-[#1A5653] bg-opacity-10 text-[#1A5653] px-3 py-1 rounded-full text-sm font-medium mb-4">
              {caseItem.category}
            </div>
            <h2 className="text-3xl font-bold text-[#1A5653] mb-6">{caseItem.title}</h2>
            
            <div className="mb-8">
              <p className="text-gray-700 leading-relaxed">{caseItem.description}</p>
            </div>
            
            {/* 项目成果 */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#1A5653] mb-4">项目成果</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="text-2xl font-bold text-[#1A5653] mb-1">{caseItem.results.energyReduction}%</div>
                  <div className="text-gray-600">能源消耗降低</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="text-2xl font-bold text-[#1A5653] mb-1">{caseItem.results.costSavings}万元</div>
                  <div className="text-gray-600">年节约成本</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="text-2xl font-bold text-[#1A5653] mb-1">{caseItem.results.carbonReduction}吨</div>
                  <div className="text-gray-600">年减少碳排放</div>
                </div>
              </div>
            </div>
            
            {/* 技术应用 */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#1A5653] mb-4">技术应用</h3>
              <div className="flex flex-wrap gap-2">
                {caseItem.technologies.map((tech: string, index: number) => (
                  <span key={index} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-[#1A5653] hover:bg-[#154744] text-white font-medium rounded-lg transition-colors duration-300"
              >
                关闭
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};