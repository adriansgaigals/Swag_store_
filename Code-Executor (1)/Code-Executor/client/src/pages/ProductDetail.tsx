import { useProduct } from "@/hooks/use-products";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag, ArrowLeft, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import { useRoute, Link } from "wouter";

export default function ProductDetail() {
  const [match, params] = useRoute("/products/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  
  const { data: product, isLoading } = useProduct(id);
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      });
    }
  };

  if (isLoading) {
    return <div className="container py-20 text-center">Loading...</div>;
  }

  if (!product) {
    return <div className="container py-20 text-center">Product not found</div>;
  }

  // Same image logic as card
  const images = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
  ];
  const imageIndex = product.id % images.length;

  return (
    <div className="container px-4 md:px-6 py-10">
      <Link href="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-2xl bg-primary/5 border shadow-sm flex items-center justify-center">
            <ShoppingBag className="h-24 w-24 text-primary/20" />
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold font-display tracking-tight text-foreground">{product.name}</h1>
            <div className="mt-4 flex items-baseline space-x-4">
              <span className="text-3xl font-bold text-primary">
                ${Number(product.price).toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">
                In Stock: {product.stock} units
              </span>
            </div>
          </div>

          <div className="prose text-muted-foreground">
            <p>{product.description || "No description available for this premium product. It features high quality materials and excellent craftsmanship."}</p>
          </div>

          <div className="pt-6 border-t">
            <Button size="lg" className="w-full md:w-auto rounded-full px-8 text-lg h-12" onClick={handleAddToCart}>
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-8">
             <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg">
                <Truck className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs font-semibold">Fast Delivery</span>
             </div>
             <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs font-semibold">2 Year Warranty</span>
             </div>
             <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg">
                <RefreshCcw className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs font-semibold">Free Returns</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
