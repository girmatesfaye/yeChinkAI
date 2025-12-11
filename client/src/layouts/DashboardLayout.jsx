import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageSquarePlus, History, Wallet, Settings } from "lucide-react";
import { Navbar } from "../components/layout/Navbar";
import { cn } from "../utils/cn";

const SidebarLink = ({ to, icon: Icon, label, active }) => (
  <Link
    to={to}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
      active
        ? "bg-brand-primary/10 text-brand-primary font-semibold shadow-sm"
        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200"
    )}
  >
    {active && (
      <motion.div
        layoutId="activeSidebar"
        className="absolute left-0 top-0 bottom-0 w-1 bg-brand-primary rounded-r-full"
      />
    )}
    <Icon
      className={cn(
        "w-5 h-5 transition-transform group-hover:scale-110",
        active && "text-brand-primary"
      )}
    />
    <span>{label}</span>
  </Link>
);

export const DashboardLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-dark transition-colors">
      <Navbar />
      <div className="flex max-w-7xl mx-auto pt-4 px-4 sm:px-6 lg:px-8 gap-6">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:block w-64 shrink-0">
          <nav className="space-y-1 sticky top-24">
            <SidebarLink
              to="/dashboard/create"
              icon={MessageSquarePlus}
              label="New Message"
              active={location.pathname === "/dashboard/create"}
            />
            <SidebarLink
              to="/dashboard/history"
              icon={History}
              label="History"
              active={location.pathname === "/dashboard/history"}
            />
            <SidebarLink
              to="/dashboard/wallet"
              icon={Wallet}
              label="Wallet"
              active={location.pathname === "/dashboard/wallet"}
            />
            <SidebarLink
              to="/dashboard/settings"
              icon={Settings}
              label="Account Settings"
              active={location.pathname === "/dashboard/settings"}
            />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 pb-16 pt-2">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
