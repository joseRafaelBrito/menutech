import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl p-8 mb-6 relative overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-white mb-2">
          Delicious <span className="italic">Food</span>
        </h1>
        <h2 className="text-2xl text-white mb-4">MENU</h2>
        <p className="text-orange-100 mb-6">
          Limited offer <span className="text-3xl font-bold text-white">50% OFF</span>
        </p>
        <Button className="bg-white text-orange-600 hover:bg-orange-50 font-semibold">
          Order Now
        </Button>
      </div>
      <div 
        className="absolute right-0 top-0 h-full w-1/2 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600')"
        }}
      />
    </div>
  );
}
