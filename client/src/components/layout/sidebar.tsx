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
}

const menuItems = [
  { icon: Home, label: "Dashboard", isActive: true },
  { icon: ShoppingCart, label: "Orders" },
  { icon: Book, label: "Menus" },
  { icon: List, label: "Categories" },
  { icon: Users, label: "Customers" },
  { icon: Calendar, label: "Table Reservation" },
  { icon: ClipboardList, label: "Order Management" },
  { icon: CreditCard, label: "POS" },
  { icon: Star, label: "Feedback System" },
  { icon: Headphones, label: "Support Desk" },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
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
      
      <nav className="mt-6">
        <div className="px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={cn(
                  "w-full flex items-center px-3 py-2 rounded-lg transition-colors",
                  item.isActive
                    ? "text-gray-100 bg-blue-500 hover:bg-blue-600"
                    : "text-gray-300 hover:bg-gray-700"
                )}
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
