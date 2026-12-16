"use client";

import { useSidebar } from "@/context/SidebarContext";

export default function MainContentArea({
  children,
}: {
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <main
      className={`min-h-screen bg-background-app transition-[padding] duration-200 ease-out ${
        collapsed ? "pl-16" : "pl-64"
      }`}
    >
      {children}
    </main>
  );
}
