import { useCartStore, useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useCreateOrder } from "@/hooks/use-orders";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createOrder = useCreateOrder();

  const handleCheckout = () => {
    if (!isAuthenticated()) {
      toast({
        title: "Login Required",
        description: "Please login to complete your purchase",
        variant: "destructive"
      });
      setLocation("/login");
      return;
    }

    const orderItems = items.map(item => ({
      productId: item.id,
      quantity: item.quantity
    }));

    createOrder.mutate({ items: orderItems }, {
      onSuccess: () => {
        clearCart();
        toast({
          title: "Order Placed!",
          description: "Thank you for your purchase.",
        });
        setLocation("/orders");
      },
      onError: () => {
        toast({
          title: "Order Failed",
          description: "Something went wrong processing your order.",
          variant: "destructive"
        });
      }
    });
  };

  if (items.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
        <Link href="/products">
          <Button size="lg" className="rounded-full px-8">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container px-4 md:px-6 py-10">
      <h1 className="text-3xl font-bold font-display mb-10">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 border rounded-xl bg-card shadow-sm items-center">
              <div className="h-24 w-24 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                 {/* Simplified image for cart list */}
                 <img 
                    src={`https://images.unsplash.com/photo-${item.id % 2 === 0 ? '1523275335684-37898b6baf30' : '1505740420928-5e560c06d30e'}?auto=format&fit=crop&w=200&q=80`}
                    alt={item.name}
                    className="h-full w-full object-cover"
                 />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg truncate">{item.name}</h3>
                <p className="text-primary font-medium">${Number(item.price).toFixed(2)}</p>
              </div>

              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center font-medium">{item.quantity}</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>

              <Button 
                variant="ghost" 
                size="icon" 
                className="text-muted-foreground hover:text-destructive"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card border rounded-xl p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${total().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>${(total() * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${(total() * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <Button 
              className="w-full rounded-full h-12 font-semibold text-lg shadow-lg shadow-primary/20" 
              onClick={handleCheckout}
              disabled={createOrder.isPending}
            >
              {createOrder.isPending ? "Processing..." : "Checkout"}
              {!createOrder.isPending && <ArrowRight className="ml-2 h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
