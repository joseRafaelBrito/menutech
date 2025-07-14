import { Users, Search, Filter, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const customers = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 234 567 8900", orders: 15, spent: 450.50, status: "Active" },
  { id: 2, name: "Sarah Wilson", email: "sarah@example.com", phone: "+1 234 567 8901", orders: 23, spent: 780.25, status: "Active" },
  { id: 3, name: "Mike Johnson", email: "mike@example.com", phone: "+1 234 567 8902", orders: 8, spent: 320.00, status: "Inactive" },
  { id: 4, name: "Emily Brown", email: "emily@example.com", phone: "+1 234 567 8903", orders: 31, spent: 920.75, status: "VIP" },
  { id: 5, name: "David Lee", email: "david@example.com", phone: "+1 234 567 8904", orders: 12, spent: 560.30, status: "Active" },
];

export default function Customers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Customers</h1>
          <p className="text-gray-400">Manage your customer database</p>
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600">
          <Users className="mr-2" size={16} />
          Add Customer
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
          <Input
            placeholder="Search customers..."
            className="pl-10 bg-gray-800 border-gray-700 text-white"
          />
        </div>
        <Button variant="outline" className="border-gray-700 text-gray-300">
          <Filter className="mr-2" size={16} />
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {customers.map((customer) => (
          <Card key={customer.id} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white text-lg">{customer.name}</CardTitle>
                <Button variant="ghost" size="icon" className="text-gray-400">
                  <MoreHorizontal size={16} />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">{customer.email}</p>
                <p className="text-gray-400 text-sm">{customer.phone}</p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-white font-semibold">{customer.orders}</p>
                  <p className="text-gray-400 text-xs">Orders</p>
                </div>
                <div>
                  <p className="text-cyan-400 font-semibold">${customer.spent}</p>
                  <p className="text-gray-400 text-xs">Total Spent</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  customer.status === 'VIP' ? 'bg-yellow-500/20 text-yellow-400' :
                  customer.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {customer.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}