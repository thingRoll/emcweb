import React from "react";
import { useNavigate } from "react-router-dom";

interface CaseProps {
  case: {
    id: number;
    title: string;
    category: string;
    imageUrl: string;
  };
}

export const CaseCard: React.FC<CaseProps> = ({ case: caseItem }) => {
  const navigate = useNavigate();
  
  const handleViewDetail = () => {
    // 导航到案例详情页面
    navigate('/cases');
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300">
      <div className="h-64 overflow-hidden">
        <img 
          src={caseItem.imageUrl} 
          alt={caseItem.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="inline-block bg-[#1A5653] bg-opacity-10 text-[#1A5653] px-3 py-1 rounded-full text-sm font-medium mb-3">
          {caseItem.category}
        </div>
        <h3 className="text-xl font-bold text-[#1A5653] mb-4">{caseItem.title}</h3>
                <button
                  onClick={handleViewDetail}
                  className="inline-flex items-center text-[#1A5653] font-medium hover:text-[#154744] transition-colors duration-300"
                >
                  查看详情
                  <i className="fa-solid fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform duration-300"></i>
                </button>
      </div>
    </div>
  );
};