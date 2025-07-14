import { Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";

export default function RightSidebar() {
  const { cartWithDishes, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  const serviceFee = 2.50;
  const total = cartTotal + serviceFee;

  return (
    <div className="w-80 bg-gray-900 p-6 overflow-y-auto">
      {/* Balance Card */}
      <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 border-none mb-6">
        <CardContent className="p-6">
          <h3 className="text-white text-lg font-semibold mb-2">Your Balance</h3>
          <div className="text-3xl font-bold text-white mb-4">$12,000</div>
          <div className="flex space-x-2">
            <Button className="bg-white text-blue-500 hover:bg-gray-100 flex-1">
              Top Up
            </Button>
            <Button className="bg-white/20 text-white hover:bg-white/30 flex-1">
              Transfer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Address Card */}
      <Card className="bg-gray-800 border-gray-700 mb-6">
        <CardContent className="p-6">
          <h3 className="text-white text-lg font-semibold mb-4">Earn $15/meal x3</h3>
          <p className="text-gray-400 text-sm mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
          </p>
          <div className="flex space-x-2">
            <Button className="bg-blue-500 hover:bg-blue-600 text-white text-sm">
              Add Details
            </Button>
            <Button variant="secondary" className="bg-gray-700 hover:bg-gray-600 text-white text-sm">
              Add Note
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Cart Summary */}
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <h3 className="text-white text-lg font-semibold mb-4">Cart Summary</h3>
          
          {cartWithDishes.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Your cart is empty</p>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {cartWithDishes.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.dish?.image}
                      alt={item.dish?.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-medium">{item.dish?.name}</h4>
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center space-x-2">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="w-6 h-6 bg-gray-700 hover:bg-gray-600 text-white"
                            onClick={() => {
                              if (item.quantity > 1) {
                                updateQuantity({ id: item.id, quantity: item.quantity - 1 });
                              } else {
                                removeFromCart(item.id);
                              }
                            }}
                          >
                            <Minus size={12} />
                          </Button>
                          <span className="text-white text-sm">{item.quantity}</span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="w-6 h-6 bg-gray-700 hover:bg-gray-600 text-white"
                            onClick={() => updateQuantity({ id: item.id, quantity: item.quantity + 1 })}
                          >
                            <Plus size={12} />
                          </Button>
                        </div>
                        <span className="text-cyan-400 text-sm font-medium">
                          ${(parseFloat(item.dish?.price || "0") * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="border-t border-gray-700 pt-4">
                <div className="flex justify-between text-gray-400 text-sm mb-2">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm mb-4">
                  <span>Service fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-lg mb-6">
                  <span>Total</span>
                  <span className="text-cyan-400">${total.toFixed(2)}</span>
                </div>
                <Button 
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                  onClick={() => clearCart()}
                >
                  Checkout
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
