import { Clock, CheckCircle, XCircle, Package, Truck, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const orders = [
  {
    id: "ORD-001",
    customerName: "John Doe",
    items: ["Margherita Pizza", "Grilled Chicken"],
    total: 31.49,
    status: "Preparing",
    timestamp: "2024-01-15 19:30",
    estimatedTime: "25 min"
  },
  {
    id: "ORD-002",
    customerName: "Sarah Wilson",
    items: ["Beef Burger", "French Fries"],
    total: 18.75,
    status: "Ready",
    timestamp: "2024-01-15 19:25",
    estimatedTime: "Ready"
  },
  {
    id: "ORD-003",
    customerName: "Mike Johnson",
    items: ["Sushi Rolls", "Miso Soup"],
    total: 28.90,
    status: "Delivered",
    timestamp: "2024-01-15 19:15",
    estimatedTime: "Completed"
  },
  {
    id: "ORD-004",
    customerName: "Emily Brown",
    items: ["Spicy Pasta", "Caesar Salad"],
    total: 22.50,
    status: "Cancelled",
    timestamp: "2024-01-15 19:10",
    estimatedTime: "Cancelled"
  },
  {
    id: "ORD-005",
    customerName: "David Lee",
    items: ["Ramen Bowl", "Gyoza"],
    total: 24.75,
    status: "Preparing",
    timestamp: "2024-01-15 19:35",
    estimatedTime: "30 min"
  },
];

export default function Orders() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Preparing':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'Ready':
        return 'bg-green-500/20 text-green-400';
      case 'Delivered':
        return 'bg-blue-500/20 text-blue-400';
      case 'Cancelled':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Preparing':
        return <Clock size={16} />;
      case 'Ready':
        return <Package size={16} />;
      case 'Delivered':
        return <CheckCircle size={16} />;
      case 'Cancelled':
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const activeOrders = orders.filter(order => ['Preparing', 'Ready'].includes(order.status));
  const todayRevenue = orders.filter(order => order.status === 'Delivered').reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Orders</h1>
          <p className="text-gray-400">Track and manage customer orders</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Package className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{orders.length}</p>
                <p className="text-gray-400 text-sm">Total Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Clock className="text-yellow-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{activeOrders.length}</p>
                <p className="text-gray-400 text-sm">Active Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {orders.filter(order => order.status === 'Delivered').length}
                </p>
                <p className="text-gray-400 text-sm">Completed Today</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <DollarSign className="text-cyan-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">${todayRevenue.toFixed(2)}</p>
                <p className="text-gray-400 text-sm">Today's Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Clock className="mr-2" size={20} />
              Active Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeOrders.map((order) => (
                <div key={order.id} className="p-4 bg-gray-900 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-white font-semibold">{order.id}</h4>
                      <p className="text-gray-400 text-sm">{order.customerName}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{order.status}</span>
                      </Badge>
                      <p className="text-cyan-400 font-semibold text-sm mt-1">${order.total}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-300 text-sm">
                        {order.items.join(', ')}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">{order.timestamp}</p>
                    </div>
                    <div className="flex space-x-2">
                      {order.status === 'Preparing' && (
                        <Button size="sm" className="bg-green-500 hover:bg-green-600">
                          Mark Ready
                        </Button>
                      )}
                      {order.status === 'Ready' && (
                        <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                          Mark Delivered
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">All Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">{order.id}</h4>
                    <p className="text-gray-400 text-sm">{order.customerName}</p>
                    <p className="text-gray-400 text-xs">{order.timestamp}</p>
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(order.status)} size="sm">
                      {order.status}
                    </Badge>
                    <p className="text-cyan-400 font-semibold text-sm mt-1">${order.total}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}