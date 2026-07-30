"use client";

import { useEffect, useState } from "react";
import { fetchProducts, type Product } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchProducts(query).then((data) => {
      setProducts(data);
    }).catch((err) => {
      alert(err.message)
    });
  }, [query]);

  return (
    <main>
      <h1>Products</h1>
      <SearchBar onChange={setQuery} />
      <div className="grid">
        {products.map((product: any, i: number) => (
          <ProductCard key={i} product={product} />
        ))}
      </div>
    </main>
  );
}
