import axiosInstance from "@/lib/axiosInstance";
import toast from "react-hot-toast";

export const handlePostApi = async (url: string, payload: any) => {
  try {
    const result = await axiosInstance.post(url, payload);
    return result.data;
  } catch (error: any) {
    toast.error(error.response.data.error[0] || "Something went wrong!");
    return null;
  }
};
