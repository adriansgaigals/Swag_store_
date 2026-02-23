import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag, Star } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  // Generate a predictable but random-looking image URL based on product ID
  // Unsplash keywords: tech, fashion, watch, headphones
  const images = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80", // Watch
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80", // Headphones
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80", // Shoe
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80", // Camera
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=500&q=80", // Headset
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80", // Sunglasses
  ];
  const imageIndex = product.id % images.length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-lg"
    >
      <Link href={`/products/${product.id}`} className="block overflow-hidden">
        <div className="aspect-[4/5] w-full overflow-hidden bg-primary/5 relative flex items-center justify-center">
          <ShoppingBag className="h-12 w-12 text-primary/20" />
          <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </Link>
      
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium text-muted-foreground">4.8</span>
        </div>
        
        <Link href={`/products/${product.id}`} className="mb-2">
          <h3 className="font-display font-semibold text-lg leading-tight text-foreground line-clamp-1 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
          {product.description || "No description available"}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">
            ${Number(product.price).toFixed(2)}
          </span>
          <Button 
            size="sm" 
            onClick={handleAddToCart}
            className="rounded-full px-4 font-semibold shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
