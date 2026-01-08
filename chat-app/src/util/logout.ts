import axiosInstance from "@/lib/axiosInstance";

export const handleLogout = async () => {
  try {
    await axiosInstance.post("/logout");
  } catch (error: any) {
    console.log("Error while logout::", error.message);
  } finally {
    localStorage.clear();
  }
};
