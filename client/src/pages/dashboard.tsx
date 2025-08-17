import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import RightSidebar from "@/components/layout/right-sidebar";
import HeroBanner from "@/components/dashboard/hero-banner";
import CategorySection from "@/components/dashboard/category-section";
import OnlineOrdering from "@/components/dashboard/online-ordering";
import PopularDishes from "@/components/dashboard/popular-dishes";
import Customers from "./customers";
import TableReservations from "./table-reservations";
import Categories from "./categories";
import Menus from "./menus";
import Orders from "./orders";

// Dashboard content component
function DashboardContent({
  onNavigateToMenus,
}: {
  onNavigateToMenus: () => void;
}) {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <OnlineOrdering />
      <PopularDishes onNavigateToMenus={onNavigateToMenus} />
    </>
  );
}

// Placeholder components for sections not yet implemented
function OrderManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Order Management</h1>
        <p className="text-gray-400">
          Advanced order tracking and management tools
        </p>
      </div>
      <div className="bg-gray-800 rounded-lg p-8 text-center">
        <p className="text-gray-400">
          Order Management features coming soon...
        </p>
      </div>
    </div>
  );
}

function POS() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Point of Sale</h1>
        <p className="text-gray-400">
          Process in-restaurant orders and payments
        </p>
      </div>
      <div className="bg-gray-800 rounded-lg p-8 text-center">
        <p className="text-gray-400">POS system coming soon...</p>
      </div>
    </div>
  );
}

function FeedbackSystem() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Feedback System</h1>
        <p className="text-gray-400">Customer reviews and ratings management</p>
      </div>
      <div className="bg-gray-800 rounded-lg p-8 text-center">
        <p className="text-gray-400">Feedback system coming soon...</p>
      </div>
    </div>
  );
}

function SupportDesk() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Support Desk</h1>
        <p className="text-gray-400">
          Customer support and helpdesk management
        </p>
      </div>
      <div className="bg-gray-800 rounded-lg p-8 text-center">
        <p className="text-gray-400">Support desk coming soon...</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const isMobile = useIsMobile();

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <DashboardContent
            onNavigateToMenus={() => setActiveSection("menus")}
          />
        );
      case "orders":
        return <Orders />;
      case "menus":
        return <Menus />;
      case "categories":
        return <Categories />;
      case "customers":
        return <Customers />;
      case "table-reservations":
        return <TableReservations />;
      case "order-management":
        return <OrderManagement />;
      case "pos":
        return <POS />;
      case "feedback":
        return <FeedbackSystem />;
      case "support":
        return <SupportDesk />;
      default:
        return (
          <DashboardContent
            onNavigateToMenus={() => setActiveSection("menus")}
          />
        );
    }
  };

  const shouldShowRightSidebar = activeSection === "dashboard";

  return (
    <div className="flex h-screen overflow-hidden bg-[#1E1E2F]">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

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
            <div
              className={`flex-1 p-6 page-fade-in content-transition ${
                shouldShowRightSidebar ? "" : "max-w-full"
              }`}
              role="tabpanel"
              aria-labelledby={`tab-${activeSection}`}
              key={activeSection}
            >
              {renderContent()}
            </div>

            {/* Right Sidebar - only show on dashboard */}
            {shouldShowRightSidebar && (
              <div className="transition-transform duration-300 ease-in-out">
                <RightSidebar />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
