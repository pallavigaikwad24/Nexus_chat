"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/util/auth";
import { useSelector } from "react-redux";
import { RootState } from "@/Redux/store";

export default function ProtectedRouting({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const userInfo = useSelector((state: RootState) => state.userInfo.value);
  useEffect(() => {
    if (!isAuthenticated()) return router.push("/login");
    if (userInfo.isVerified && !userInfo.id)
      return router.push("/profile-setup");
    return router.push("/dashboard");
  }, []);

  return <>{children}</>;
}
