"use client";

import { Course } from "../../services/cmsService";
import { Dumbbell, DollarSign, Settings } from "lucide-react";

interface CourseCardProps {
  course: Course;
}

export const CourseCard = ({ course }: CourseCardProps) => {
  const handleManageContent = () => {
    console.log(`Gestionando contenido del curso ID: ${course.id}`);
    // Futuro: router.push(`/dashboard/programs/${course.id}`)
  };

  const levelColors = {
    BEGINNER: "bg-green-100 text-green-800",
    INTERMEDIATE: "bg-yellow-100 text-yellow-800",
    ADVANCED: "bg-red-100 text-red-800",
  };

  const levelText = {
    BEGINNER: "Principiante",
    INTERMEDIATE: "Intermedio",
    ADVANCED: "Avanzado",
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col h-full">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            <Dumbbell className="w-6 h-6 text-blue-600" />
          </div>
          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${levelColors[course.level]}`}>
            {levelText[course.level]}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{course.title}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>
        
        <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
          {course.accessType === "FREE" ? (
            <span className="text-green-600">Totalmente Gratis</span>
          ) : (
            <div className="flex items-center text-gray-900">
              <DollarSign className="w-4 h-4 mr-0.5 text-gray-500" />
              <span>{course.price}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="bg-gray-50 px-5 py-4 border-t border-gray-100 mt-auto">
        <button
          onClick={handleManageContent}
          className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
        >
          <Settings className="w-4 h-4" />
          <span>Gestionar Contenido</span>
        </button>
      </div>
    </div>
  );
};
