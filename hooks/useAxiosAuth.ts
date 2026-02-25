import { useAuth } from "@clerk/nextjs";
import { useEffect } from "react";
import { axiosInstance } from "../lib/axios";

export const useAxiosAuth = () => {
   const { getToken } = useAuth();

   useEffect(() => {
      const requestIntercept = axiosInstance.interceptors.request.use(
         async (config) => {
            const token = await getToken();
            console.log("Token:", token);
            if (token) {
               config.headers["Authorization"] = `Bearer ${token}`;
            }
            return config;
         },
         (error) => Promise.reject(error)
      );

      return () => {
         axiosInstance.interceptors.request.eject(requestIntercept);
      };
   }, [getToken]);

   return axiosInstance;
};
