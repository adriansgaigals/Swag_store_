import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateProduct, useCreateCategory, useCategories } from "@/hooks/use-products";
import { insertProductSchema, insertCategorySchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/lib/store";
import { Redirect } from "wouter";
import { z } from "zod";

export default function Admin() {
  const { user, isAdmin } = useAuthStore();
  const { toast } = useToast();
  const createProduct = useCreateProduct();
  const createCategory = useCreateCategory();
  const { data: categories } = useCategories();

  // Redirect if not admin
  if (!user || !isAdmin()) {
    return <Redirect to="/" />;
  }

  // --- Category Form ---
  const categoryForm = useForm({
    resolver: zodResolver(insertCategorySchema),
    defaultValues: { name: "" },
  });

  const onCategorySubmit = (data: any) => {
    createCategory.mutate(data, {
      onSuccess: () => {
        toast({ title: "Category Created" });
        categoryForm.reset();
      },
      onError: () => toast({ title: "Error", variant: "destructive" }),
    });
  };

  // --- Product Form ---
  // We need to coerce price and stock to numbers for Zod
  const productFormSchema = insertProductSchema.extend({
    price: z.coerce.number(),
    stock: z.coerce.number(),
    categoryId: z.coerce.number().optional(),
  });

  const productForm = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      stock: 0,
    },
  });

  const onProductSubmit = (data: any) => {
    createProduct.mutate(data, {
      onSuccess: () => {
        toast({ title: "Product Created" });
        productForm.reset();
      },
      onError: () => toast({ title: "Error", variant: "destructive" }),
    });
  };

  return (
    <div className="container max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold font-display mb-8">Admin Dashboard</h1>

      <Tabs defaultValue="products">
        <TabsList className="mb-8">
          <TabsTrigger value="products">Add Product</TabsTrigger>
          <TabsTrigger value="categories">Add Category</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <div className="bg-card border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Create New Product</h2>
            <Form {...productForm}>
              <form onSubmit={productForm.handleSubmit(onProductSubmit)} className="space-y-4">
                <FormField
                  control={productForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={productForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl><Textarea {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={productForm.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price ($)</FormLabel>
                        <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={productForm.control}
                    name="stock"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Stock Quantity</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={productForm.control}
                  name="categoryId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories?.map((c) => (
                            <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={createProduct.isPending}>
                  {createProduct.isPending ? "Creating..." : "Create Product"}
                </Button>
              </form>
            </Form>
          </div>
        </TabsContent>

        <TabsContent value="categories">
          <div className="bg-card border rounded-xl p-6 shadow-sm max-w-md">
            <h2 className="text-xl font-semibold mb-6">Create New Category</h2>
            <Form {...categoryForm}>
              <form onSubmit={categoryForm.handleSubmit(onCategorySubmit)} className="space-y-4">
                <FormField
                  control={categoryForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={createCategory.isPending}>
                  {createCategory.isPending ? "Creating..." : "Create Category"}
                </Button>
              </form>
            </Form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
