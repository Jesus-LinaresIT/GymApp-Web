import { AxiosInstance } from "axios";

export interface CreateCourseDTO {
   title: string;
   description: string;
   level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
   accessType: "FREE" | "PREMIUM";
   price?: number;
}

export interface Course {
   id: string;
   title: string;
   description: string;
   level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
   accessType: "FREE" | "PREMIUM";
   price: number;
}

export const getCourses = async (axiosAuth: AxiosInstance): Promise<Course[]> => {
   try {
      const response = await axiosAuth.get("/courses");
      return response.data;
   } catch (error) {
      console.error("Error fetching courses:", error);
      throw error;
   }
};

export const createCourse = async (
   axiosAuth: AxiosInstance,
   courseData: CreateCourseDTO
): Promise<Course> => {
   try {
      const response = await axiosAuth.post("/v1/cms/courses", courseData);
      return response.data;
   } catch (error) {
      console.error("Error creating course:", error);
      throw error;
   }
};
