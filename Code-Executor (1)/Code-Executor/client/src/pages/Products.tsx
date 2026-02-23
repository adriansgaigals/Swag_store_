import { useState, useEffect } from "react";
import { useProducts, useCategories } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useLocation } from "wouter";

export default function Products() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get("category") ? Number(searchParams.get("category")) : undefined;

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>(initialCategory);
  
  // Use debounced search in real app, simple state here
  const { data: products, isLoading: loadingProducts } = useProducts(categoryId, search);
  const { data: categories } = useCategories();

  const handleClearFilters = () => {
    setSearch("");
    setCategoryId(undefined);
  };

  return (
    <div className="container px-4 md:px-6 py-10">
      <div className="mb-10 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight font-display">All Products</h1>
        <p className="text-muted-foreground">Browse our collection of premium items.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 space-y-6">
          <div className="bg-card rounded-xl border p-6 shadow-sm sticky top-24">
            <div className="flex items-center gap-2 mb-6 text-foreground font-semibold">
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search products..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select 
                  value={categoryId?.toString() || "all"} 
                  onValueChange={(val) => setCategoryId(val === "all" ? undefined : Number(val))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories?.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {(search || categoryId) && (
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={handleClearFilters}
                >
                  <X className="mr-2 h-4 w-4" /> Clear Filters
                </Button>
              )}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loadingProducts ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-[4/5] rounded-xl bg-primary/5 animate-pulse" />
                  <div className="h-4 w-2/3 bg-muted animate-pulse" />
                  <div className="h-4 w-1/3 bg-muted animate-pulse" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">No products found</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your filters or search terms.</p>
              <Button 
                variant="link" 
                onClick={handleClearFilters}
                className="mt-4"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
