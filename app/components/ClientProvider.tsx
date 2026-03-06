"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";
import React from "react";

export default function ClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      {children}

      {/* Modern Toast */}
     <Toaster
  position="top-right"
  toastOptions={{
    success: {
      style: {
        background: "#16a34a",
        color: "#fff",
      },
      iconTheme: {
        primary: "#fff",
        secondary: "#16a34a",
      },
    },
  }}
/>
    </SessionProvider>
  );
}