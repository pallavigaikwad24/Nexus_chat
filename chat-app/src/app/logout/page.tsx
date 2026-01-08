"use client";
import { handleLogout } from "@/util/logout";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function Logout() {
  const router = useRouter();

  useEffect(() => {
    const logout = async () => {
      await handleLogout();
      router.push("/login");
    };
    logout();
  }, [router]);
  return null;
}

export default Logout;
