import React from "react";
import { Outlet } from "react-router-dom";
import { ThemeToggle } from "../components/common/ThemeToggle";

export const PublicCardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-dark transition-colors flex flex-col">
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-brand-dark">
        <span className="text-xl font-bold text-brand-primary font-ethiopian">
          yeChink
        </span>
        <ThemeToggle />
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
