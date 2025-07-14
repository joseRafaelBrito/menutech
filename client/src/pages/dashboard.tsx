import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import RightSidebar from "@/components/layout/right-sidebar";
import HeroBanner from "@/components/dashboard/hero-banner";
import CategorySection from "@/components/dashboard/category-section";
import OnlineOrdering from "@/components/dashboard/online-ordering";
import PopularDishes from "@/components/dashboard/popular-dishes";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="flex h-screen overflow-hidden bg-[#1E1E2F]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Sidebar Overlay for Mobile */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        {/* Main Dashboard Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="flex">
            {/* Main Content */}
            <div className="flex-1 p-6">
              <HeroBanner />
              <CategorySection />
              <OnlineOrdering />
              <PopularDishes />
            </div>
            
            {/* Right Sidebar */}
            <RightSidebar />
          </div>
        </main>
      </div>
    </div>
  );
}
