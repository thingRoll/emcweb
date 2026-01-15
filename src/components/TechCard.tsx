import React from "react";
import { Card } from "./Card";
import { useNavigate } from "react-router-dom";

interface TechProps {
  tech: {
    id: number;
    title: string;
    description: string;
  };
}

export const TechCard: React.FC<TechProps> = ({ tech }) => {
  const navigate = useNavigate();
  
  const handleViewDetail = () => {
    // 导航到技术详情页面
    navigate('/technologies');
  };
  
  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 border border-gray-100 bg-gradient-to-br from-white to-gray-50">
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#1A5653] mb-3">{tech.title}</h3>
        <p className="text-gray-600 mb-4">{tech.description}</p>
                <button
                  onClick={handleViewDetail}
                  className="inline-flex items-center text-[#1A5653] font-medium hover:text-[#154744] transition-colors duration-300"
                >
                  查看详情
                  <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                </button>
      </div>
    </Card>
  );
};