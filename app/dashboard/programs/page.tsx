"use client";

import { useEffect, useState } from "react";
import { useAxiosAuth } from "../../../hooks/useAxiosAuth";
import { getCourses, Course } from "../../../services/cmsService";
import { CreateCourseModal } from "../../../components/programs/CreateCourseModal";
import { CourseCard } from "../../../components/programs/CourseCard";
import { LayoutDashboard } from "lucide-react";

export default function ProgramsPage() {
  const axiosAuth = useAxiosAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      // Intentar obtener desde la API Real
      const data = await getCourses(axiosAuth);
      setCourses(data);
    } catch (error) {
      console.error("Error cargando programas, cargando mocks", error);
      
      // Fallback Visual
      setCourses([
        {
          id: "mock-1",
          title: "Fuerza Base 5x5",
          description: "Programa estándar para ganar fuerza centrado en ejercicios multiarticulares y progresión lineal.",
          level: "BEGINNER",
          accessType: "FREE",
          price: 0,
        },
        {
          id: "mock-2",
          title: "Powerbuilding Élite",
          description: "Combina lo mejor de la halterofilia y el culturismo. Maximiza tuRM mientras creces.",
          level: "ADVANCED",
          accessType: "PREMIUM",
          price: 29.99,
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [axiosAuth]);

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Mis Programas</h1>
          <p className="text-sm text-gray-500 mt-1">Crea y administra tus planes de entrenamiento, fases y rutinas.</p>
        </div>
        
        <CreateCourseModal axiosAuth={axiosAuth} onCourseCreated={fetchCourses} />
      </div>

      {loading ? (
        <div className="w-full h-64 flex flex-col items-center justify-center text-gray-500 gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>
          <p>Cargando programas...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="w-full flex justify-center py-16">
          <div className="text-center bg-white border border-gray-200 rounded-2xl p-10 max-w-lg shadow-sm">
            <div className="mx-auto bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <LayoutDashboard className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No tienes programas creados</h3>
            <p className="text-gray-500 text-sm mb-6">
              Comienza a estructurar tu contenido de entrenamiento. Crea tu primer programa y luego añádele fases y rutinas.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
