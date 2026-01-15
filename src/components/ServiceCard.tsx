import React from "react";
import { Card } from "./Card";
import { useNavigate } from "react-router-dom";

interface ServiceProps {
  service: {
    id: number;
    title: string;
    description: string;
    icon: string;
  };
}

export const ServiceCard: React.FC<ServiceProps> = ({ service }) => {
  const navigate = useNavigate();
  
  const handleLearnMore = () => {
    // 导航到服务页面的特定区域
    navigate('/services');
  };
  
  return (
    <Card className="h-full group hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="p-8">
        <div className="w-16 h-16 bg-[#1A5653] bg-opacity-10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#1A5653] group-hover:text-white transition-all duration-300">
          <i className={`fa-solid ${service.icon} text-2xl text-[#1A5653] group-hover:text-white transition-colors duration-300`}></i>
        </div>
        <h3 className="text-2xl font-bold text-[#1A5653] mb-4">{service.title}</h3>
        <p className="text-gray-600 mb-6">{service.description}</p>
                <button
                  onClick={handleLearnMore}
                  className="inline-flex items-center text-[#1A5653] font-medium group-hover:text-[#154744] transition-colors duration-300"
                >
                  了解更多
                  <i className="fa-solid fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform duration-300"></i>
                </button>
      </div>
    </Card>
  );
};