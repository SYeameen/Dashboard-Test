"use client";

import Navbar from "@/app/components/navbar/navbar";
import Sidebar from "@/app/components/side-bar/side-bar";
import MainContent from "../main-contents/page";

const Home: React.FC = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <MainContent />
      </div>
    </div>
  );
};

export default Home;
