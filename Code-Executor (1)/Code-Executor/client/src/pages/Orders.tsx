import { useOrders } from "@/hooks/use-orders";
import { format } from "date-fns";
import { Package, Clock, CheckCircle, Truck } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Orders() {
  const { isAuthenticated } = useAuthStore();
  const { data: orders, isLoading } = useOrders();

  if (!isAuthenticated()) {
    return (
       <div className="container py-20 text-center">
         <h2 className="text-2xl font-bold mb-4">Please log in to view your orders</h2>
         <Link href="/login"><Button>Log In</Button></Link>
       </div>
    );
  }

  if (isLoading) {
    return <div className="container py-20 text-center">Loading orders...</div>;
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <Package className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
        <p className="text-muted-foreground mb-8">Start shopping to see your orders here.</p>
        <Link href="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container px-4 md:px-6 py-10">
      <h1 className="text-3xl font-bold font-display mb-10">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order: any) => (
          <div key={order.id} className="bg-card border rounded-xl overflow-hidden shadow-sm">
            <div className="bg-muted/30 px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Order ID</p>
                <p className="font-mono text-sm font-bold">#{order.id}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Date Placed</p>
                <p className="text-sm font-semibold">
                  {order.createdAt ? format(new Date(order.createdAt), "MMM d, yyyy") : "N/A"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
                <p className="text-sm font-bold text-primary">${Number(order.total).toFixed(2)}</p>
              </div>
              <div className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 flex items-center gap-1">
                 {order.status === 'New' && <Clock className="w-3 h-3" />}
                 {order.status === 'Shipped' && <Truck className="w-3 h-3" />}
                 {order.status === 'Paid' && <CheckCircle className="w-3 h-3" />}
                 {order.status}
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {order.items?.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-muted rounded-md overflow-hidden">
                          {/* Placeholder thumbnail */}
                          <div className="w-full h-full bg-primary/10" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.product?.name || "Product"}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-medium">${Number(item.unitPrice).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
