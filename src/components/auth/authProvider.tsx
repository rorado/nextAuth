"use client";
import { SessionProvider } from "next-auth/react";

interface Iprops {
  children: React.ReactNode;
}

function AuthProvider({ children }: Iprops) {
  return <SessionProvider>{children}</SessionProvider>;
}

export default AuthProvider;
