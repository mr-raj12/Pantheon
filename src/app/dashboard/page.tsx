"use client";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { useEffect } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Show toast only on first login
  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      const welcomeShown = localStorage.getItem("welcomeShown");

      if (!welcomeShown) {
        console.log("welcome");
        toast.success(`Welcome ${session.user.name || "User"} 🎉`, {
          duration: 3000,
          position: "top-center",
        });
        localStorage.setItem("welcomeShown", "true");
      }
    }
  }, [status, session]);

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  if (status === "authenticated") {
    return (
      <div>
        <Toaster />
        <h1>Hello {session?.user?.name}</h1>
        <p>Email: {session?.user?.email}</p>
        <p>Role: {session?.user?.role}</p>
        <p>ID: {session?.user?.id}</p>
        <p>Image: {session?.user?.image}</p>
      </div>
    );
  } else {
    router.push("/auth/signin");
  }

  return null;
}
