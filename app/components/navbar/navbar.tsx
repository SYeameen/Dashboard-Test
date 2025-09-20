"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import MyProfile from "@/app/assets/footer-profile.jpg";
import { motion } from "framer-motion";

const Navbar: React.FC = () => {
  return (
    <header className="flex justify-between items-center bg-neutral-800 shadow px-6 py-4">
      {/* Search bar */}
      <div className="relative  max-w-md">
        <input
          type="text"
          placeholder="Looking for something..."
          className="w-full border text-gray-400 border-gray-700 rounded-lg px-10 py-2 focus:outline-none  transition-colors"
        />
        <motion.div
          whileHover={{ scale: 1.3 }}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        >
          <Icon icon="mdi:magnify" width={20} />
        </motion.div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 ml-6">
        <Icon icon="tabler:message" className="text-gray-500" width="24" />
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="relative p-2 hover:bg-gray-200 rounded-full transition-colors"
        >
          <Icon icon="mdi:bell-outline" width={22} className=" text-gray-500" />
          <span className="absolute top-3 right-2.5 w-2 h-2 bg-red-600 rounded-full"></span>
        </motion.button>

        <motion.div
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <Image
            src={MyProfile}
            alt="my-avatar"
            width={40}
            className="rounded-full object-cover "
          />
        </motion.div>
      </div>
    </header>
  );
};

export default Navbar;
