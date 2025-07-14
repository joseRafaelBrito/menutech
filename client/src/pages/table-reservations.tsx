import { Calendar, Clock, Users, Phone, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const reservations = [
  {
    id: 1,
    customerName: "Alice Johnson",
    phone: "+1 234 567 8900",
    date: "2024-01-15",
    time: "19:30",
    guests: 4,
    table: "T-05",
    status: "Confirmed",
    notes: "Anniversary dinner"
  },
  {
    id: 2,
    customerName: "Bob Smith",
    phone: "+1 234 567 8901",
    date: "2024-01-15",
    time: "20:00",
    guests: 2,
    table: "T-12",
    status: "Pending",
    notes: "Window seat preferred"
  },
  {
    id: 3,
    customerName: "Carol Davis",
    phone: "+1 234 567 8902",
    date: "2024-01-16",
    time: "18:45",
    guests: 6,
    table: "T-08",
    status: "Confirmed",
    notes: "Business dinner"
  },
  {
    id: 4,
    customerName: "David Wilson",
    phone: "+1 234 567 8903",
    date: "2024-01-16",
    time: "19:15",
    guests: 3,
    table: "T-03",
    status: "Cancelled",
    notes: "Family gathering"
  },
  {
    id: 5,
    customerName: "Emma Brown",
    phone: "+1 234 567 8904",
    date: "2024-01-17",
    time: "20:30",
    guests: 2,
    table: "T-15",
    status: "Confirmed",
    notes: "Date night"
  },
];

export default function TableReservations() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-500/20 text-green-400';
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'Cancelled':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Table Reservations</h1>
          <p className="text-gray-400">Manage restaurant table bookings</p>
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600">
          <Plus className="mr-2" size={16} />
          New Reservation
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Calendar className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">23</p>
                <p className="text-gray-400 text-sm">Today's Reservations</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Users className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">84</p>
                <p className="text-gray-400 text-sm">Expected Guests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <Clock className="text-cyan-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">95%</p>
                <p className="text-gray-400 text-sm">Table Occupancy</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Recent Reservations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reservations.map((reservation) => (
              <div key={reservation.id} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {reservation.customerName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{reservation.customerName}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span className="flex items-center">
                        <Phone className="mr-1" size={12} />
                        {reservation.phone}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="mr-1" size={12} />
                        {reservation.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="mr-1" size={12} />
                        {reservation.time}
                      </span>
                      <span className="flex items-center">
                        <Users className="mr-1" size={12} />
                        {reservation.guests} guests
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-white font-medium">Table {reservation.table}</p>
                    <p className="text-gray-400 text-sm">{reservation.notes}</p>
                  </div>
                  <Badge className={getStatusColor(reservation.status)}>
                    {reservation.status}
                  </Badge>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                      <Edit size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-400">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}