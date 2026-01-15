import React from "react";
import { Card } from "./Card";

interface ServiceDetailProps {
  service: {
    id: number;
    title: string;
    description: string;
    benefits: string[];
  };
}

export const ServiceDetailCard: React.FC<ServiceDetailProps> = ({ service }) => {
  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#1A5653] mb-4">{service.title}</h3>
        <p className="text-gray-600 mb-6">{service.description}</p>
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700">客户收益：</h4>
          {service.benefits.map((benefit, index) => (
            <div key={index} className="flex items-start">
              <div className="w-5 h-5 bg-[#34D399] rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                <i className="fa-solid fa-check text-white text-xs"></i>
              </div>
              <p className="text-gray-600 text-sm">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};