"use client";

import { useEffect, useState } from "react";
import { useAxiosAuth } from "../../../hooks/useAxiosAuth";
import { getStudents } from "../../../services/coachService";
import { InviteStudentModal } from "../../../components/students/InviteStudentModal";
import { StudentsTable, Student } from "../../../components/students/StudentsTable";

export default function StudentsPage() {
  const axiosAuth = useAxiosAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await getStudents(axiosAuth);
        console.log("Data:", data);
        if (isMounted) {
          setStudents(data);
        }
      } catch (error) {
        console.error("Error cargando estudiantes", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchStudents();

    return () => {
      isMounted = false;
    };
  }, [axiosAuth]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Mis Alumnos</h1>
          <p className="text-sm text-gray-500 mt-1">Gestiona el progreso de tus alumnos e invita a nuevos.</p>
        </div>
        
        <InviteStudentModal axiosAuth={axiosAuth} />
      </div>

      <StudentsTable students={students} loading={loading} />
    </div>
  );
}
