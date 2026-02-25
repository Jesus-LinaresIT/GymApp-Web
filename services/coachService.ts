import { AxiosInstance } from "axios";

export const getStudents = async (axiosAuth: AxiosInstance) => {
   try {
      const response = await axiosAuth.get("/v1/coach/students");
      return response.data;
   } catch (error) {
      console.error("Error fetching students:", error);
      throw error;
   }
};

export const generateInviteCode = async (axiosAuth: AxiosInstance): Promise<string> => {
   try {
      const response = await axiosAuth.post("/v1/coach/invite");
      return response.data; // Asumiendo que el backend retorna el string directamente o ajustarlo a response.data.code
   } catch (error) {
      console.error("Error generating invite code:", error);
      throw error;
   }
};
