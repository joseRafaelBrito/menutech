import { cn } from "@/lib/utils";
import { 
  Home, 
  ShoppingCart, 
  Book, 
  List, 
  Users, 
  Calendar, 
  ClipboardList,
  CreditCard,
  Star,
  Headphones,
  Utensils
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const menuItems = [
  { id: "dashboard", icon: Home, label: "Dashboard" },
  { id: "orders", icon: ShoppingCart, label: "Orders" },
  { id: "menus", icon: Book, label: "Menus" },
  { id: "categories", icon: List, label: "Categories" },
  { id: "customers", icon: Users, label: "Customers" },
  { id: "table-reservations", icon: Calendar, label: "Table Reservation" },
  { id: "order-management", icon: ClipboardList, label: "Order Management" },
  { id: "pos", icon: CreditCard, label: "POS" },
  { id: "feedback", icon: Star, label: "Feedback System" },
  { id: "support", icon: Headphones, label: "Support Desk" },
];

export default function Sidebar({ isOpen, onClose, activeSection, onSectionChange }: SidebarProps) {
  return (
    <div
      className={cn(
        "w-64 bg-gray-800 shadow-xl sidebar-transition transform fixed lg:relative z-30 h-full",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}
    >
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Utensils className="text-white" size={16} />
          </div>
          <span className="text-xl font-bold text-white">Foodpanda</span>
        </div>
      </div>
      
      <nav className="mt-6" role="tablist">
        <div className="px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                className={cn(
                  "w-full flex items-center px-3 py-2 rounded-lg transition-all duration-200 ease-in-out relative",
                  isActive
                    ? "text-gray-100 nav-item-active"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white hover:scale-105"
                )}
                onClick={() => {
                  onSectionChange(item.id);
                  if (window.innerWidth < 1024) {
                    onClose();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSectionChange(item.id);
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }
                }}
              >
                <Icon size={16} className="mr-3" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
