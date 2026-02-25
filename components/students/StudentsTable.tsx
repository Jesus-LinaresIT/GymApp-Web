"use client";

// Define un tipo básico en base a lo que esperamos mostrar
export interface Student {
  id: string;
  email: string; // Para mostrar algo de info del alumno si se tiene
  courseName: string;
  currentPhase: string;
  progressPercentage: number;
}

interface StudentsTableProps {
  students: Student[];
  loading: boolean;
}

export const StudentsTable = ({ students, loading }: StudentsTableProps) => {
  if (loading) {
    return (
      <div className="w-full h-48 flex items-center justify-center text-gray-500">
        Cargando alumnos...
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="w-full p-8 text-center text-gray-500 bg-white rounded-lg border border-gray-200 shadow-sm mt-4">
        No tienes alumnos asignados todavía. ¡Invita a uno para empezar!
      </div>
    );
  }

  return (
    <div className="mt-4 bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Alumno / Curso
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fase Actual
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Progreso
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{student.email}</div>
                <div className="text-sm text-gray-500">{student.courseName}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                  {student.currentPhase}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center space-x-2">
                  <div className="w-full max-w-[150px] bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(0, student.progressPercentage))}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{student.progressPercentage}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
