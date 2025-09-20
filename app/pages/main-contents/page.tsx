"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import TomatoImg from "@/app/assets/tomato.jpg";
import CarrotImg from "@/app/assets/carrot.jpg";
import SpinachImg from "@/app/assets/spinach.jpg";

import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  PieController,
  ChartOptions,
} from "chart.js";
import { motion } from "framer-motion";

Chart.register(PieController, ArcElement, Tooltip, Legend);

const MainContent: React.FC = () => {
  const pieRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!pieRef.current) return;

    const data = {
      labels: ["Tomatoes", "Spinach", "Carrot", "Radish", "Chillies"],
      datasets: [
        {
          data: [40, 15, 5, 12, 28],
          backgroundColor: [
            "#920F20",
            "#22C55E",
            "#F97316",
            "#A3E635",
            "#1D5137",
          ],
        },
      ],
    };

    const options: ChartOptions<"pie"> = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "right",
          labels: { color: "#adadad" },
        },
      },
    };

    const chart = new Chart(pieRef.current, {
      type: "pie",
      data,
      options,
    });

    return () => chart.destroy();
  }, []);

  const payments = [
    { id: 1, name: "Asif", amount: "Tk. 1,000", date: "2025-09-01" },
    { id: 2, name: "Latif", amount: "Tk. 2,050", date: "2025-09-02" },
    { id: 3, name: "Akib", amount: "Tk. 5,000", date: "2025-09-03" },
    { id: 4, name: "Zamaan", amount: "Tk. 3,200", date: "2025-09-05" },
    { id: 5, name: "Iqbal", amount: "Tk. 2,500", date: "2025-09-07" },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-8 bg-neutral-900 max-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="header">
          <h1 className="text-3xl text-neutral-500">Welcome Onboard Mr. X,</h1>
        </div>
        {/* Product Cards */}
        <section aria-label="product-cards" className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.article
              className="bg-gradient-to-r from-red-300 to-gray-400 rounded-xl shadow-md p-6 flex flex-col items-center h-full"
              whileHover={{ scale: 1.05, translateY: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg mb-4">
                <Image
                  src={TomatoImg}
                  alt="Tomato"
                  width={112}
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="text-lg font-semibold text-red-600">Tomato</h3>
              <p className="text-gray-200">Fresh red tomatoes</p>
            </motion.article>

            <motion.article
              className="bg-gradient-to-r from-orange-300 to-gray-400 rounded-xl shadow-md p-6 flex flex-col items-center h-full"
              whileHover={{ scale: 1.05, translateY: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg mb-4">
                <Image
                  src={CarrotImg}
                  alt="Carrot"
                  width={112}
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="text-lg font-semibold text-orange-600">Carrot</h3>
              <p className="text-gray-200">Organic orange carrots</p>
            </motion.article>

            <motion.article
              className="bg-gradient-to-r from-green-300 to-gray-400 rounded-xl shadow-md p-6 flex flex-col items-center h-full"
              whileHover={{ scale: 1.05, translateY: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg mb-4">
                <Image
                  src={SpinachImg}
                  alt="Spinach"
                  width={112}
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="text-lg font-semibold text-green-600">Spinach</h3>
              <p className="text-gray-200">Healthy green spinach</p>
            </motion.article>
          </div>
        </section>

        {/* Pie Chart */}
        <section aria-label="vegetable-chart" className="w-full">
          <div className="bg-neutral-700 rounded-xl shadow-md p-6">
            <h3 className="text-gray-300 text-xl font-semibold mb-4">
              Vegetable Distribution
            </h3>
            <div className="flex items-center ">
              <div className="w-1/2 h-80">
                <canvas ref={pieRef} />
              </div>
              <div className="w-1/2 flex justify-center items-center"></div>
            </div>
          </div>
        </section>

        {/* Payment History */}
        <section aria-label="payment-history" className="w-full">
          <div className="bg-neutral-700 rounded-xl shadow-md p-6">
            <h3 className=" text-gray-300 text-xl font-semibold mb-4">
              Payment History
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full  table-auto border-collapse">
                <thead>
                  <tr className="bg-neutral-400 text-white">
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Amount</th>
                    <th className="px-4 py-2 text-left">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment, idx) => (
                    <tr
                      key={payment.id}
                      className={
                        idx % 2 === 0 ? "bg-neutral-700" : "bg-neutral-600"
                      }
                    >
                      <td className="px-4 py-2">{payment.name}</td>
                      <td className="px-4 py-2">{payment.amount}</td>
                      <td className="px-4 py-2">{payment.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default MainContent;
