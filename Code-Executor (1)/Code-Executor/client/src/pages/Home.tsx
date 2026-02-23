import { useProducts, useCategories } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Sparkles, TrendingUp, Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: featuredProducts, isLoading: loadingProducts } = useProducts();
  const { data: categories, isLoading: loadingCategories } = useCategories();

  // Show only first 4 products as featured
  const displayedProducts = featuredProducts?.slice(0, 4) || [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 lg:py-32 hero-gradient">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary w-fit">
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  New Collection Available
                </div>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none font-display text-balance">
                  Elevate Your <span className="text-primary">Lifestyle</span> with Premium Gear
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl text-balance">
                  Discover a curated collection of high-quality products designed for modern living.
                  From tech to fashion, we have everything you need.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/products">
                  <Button size="lg" className="rounded-full px-8 text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                    Shop Now
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="outline" size="lg" className="rounded-full px-8 text-base">
                    Join Membership
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-[500px] lg:max-w-none"
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-primary/5 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
                <Sparkles className="h-32 w-32 text-primary/20" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-muted/50 border-y border-border/50">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On all orders over $100" },
              { icon: Sparkles, title: "Premium Quality", desc: "Certified authentic products" },
              { icon: TrendingUp, title: "Latest Trends", desc: "Updated collections weekly" }
            ].map((feature, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 rounded-xl bg-background border shadow-sm">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold tracking-tight">Shop by Category</h2>
            <Link href="/products" className="text-primary hover:underline flex items-center">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {loadingCategories ? (
               // Loading skeletons
               Array.from({ length: 4 }).map((_, i) => (
                 <div key={i} className="h-32 rounded-xl bg-muted animate-pulse" />
               ))
            ) : (
               categories?.map((category) => (
                 <Link key={category.id} href={`/products?category=${category.id}`}>
                   <div className="group cursor-pointer rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                     <h3 className="text-lg font-semibold text-center group-hover:text-primary transition-colors">
                       {category.name}
                     </h3>
                   </div>
                 </Link>
               ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold tracking-tight">Featured Products</h2>
            <Link href="/products" className="text-primary hover:underline flex items-center">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingProducts ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-[4/5] rounded-xl bg-muted animate-pulse" />
                  <div className="h-4 w-2/3 bg-muted animate-pulse" />
                  <div className="h-4 w-1/3 bg-muted animate-pulse" />
                </div>
              ))
            ) : (
              displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
