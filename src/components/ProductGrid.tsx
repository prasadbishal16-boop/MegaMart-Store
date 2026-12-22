import { ProductCard } from "./ProductCard";
import { Product } from "@/types";

export function ProductGrid({ products, title }: { products: Product[]; title: string }) {
  return (
    <div className="my-6">
      <h2 className="text-xl font-bold text-flipkart-dark mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}