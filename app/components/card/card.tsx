"use client";

import { motion } from "framer-motion";

interface CardProps {
  title: string;
  body: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ title, body, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-neutral-800 p-6 rounded-xl shadow-md cursor-pointer"
      onClick={onClick}
    >
      <h2 className="text-lg font-semibold text-gray-200 mb-2">{title}</h2>
      <p className="text-gray-400 text-sm">{body.slice(0, 100)}...</p>
    </motion.div>
  );
};

export default Card;
