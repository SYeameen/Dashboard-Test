"use client";
import React from "react";
import Image from "next/image";
import VeggieLogo from "@/app/assets/logo.jpg";
import FooterProfile from "@/app/assets/footer-profile.jpg";
import { Icon } from "@iconify/react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const Sidebar: React.FC = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/", icon: "mdi:view-dashboard-outline" },
    { name: "Posts", href: "/", icon: "mdi:file-document-outline" },
    { name: "Buy & Sell", href: "/", icon: "mage:basket" },
    { name: "My Fovourite", href: "/", icon: "mdi:favourite" },
    { name: "Users", href: "/users", icon: "mdi:account-group-outline" },
  ];

  return (
    <motion.aside
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="w-85 bg-gray-950 flex flex-col h-screen"
    >
      {/* Logo */}
      <div className="flex flex-col pl-5 pt-4 pb-4">
        <div className="flex items-center gap-3">
          <Image
            src={VeggieLogo}
            alt="Logo"
            width={50}
            height={50}
            className="object-cover rounded-full"
          />
          <h1 className="text-3xl font-bold text-blue-950 cursor-pointer hover:text-white/80 transition-colors">
            BusketBro
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-5 px-5">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.href;
          const linkClasses = `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive
              ? "bg-indigo-100 text-indigo-600"
              : "text-gray-700 hover:text-purple-500"
          }`;

          return (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.08 }}
              className={linkClasses}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="flex items-center justify-center"
              >
                <Icon icon={item.icon} width={30} />
              </motion.div>
              <span className="font-medium">{item.name}</span>
            </motion.a>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 flex items-center justify-between">
        {/* User Info */}
        <motion.div
          className="flex items-center gap-3 p-3 rounded-lg hover: cursor-pointer"
          whileHover={{ scale: 1.03 }}
        >
          <Image
            src={FooterProfile}
            alt="User Avatar"
            width={35}
            className="rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="text-gray-600 font-sm">Sajjad Yeameen</span>
            <span className="text-gray-600 text-sm">View Profile</span>
          </div>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          className="flex items-center gap-2 p-3 rounded-lg hover:cursor-pointer"
          whileHover={{ scale: 1.03 }}
        >
          <Icon icon="mdi:logout" width={24} className="text-gray-400" />
          <span className="text-gray-400 font-medium">Logout</span>
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
