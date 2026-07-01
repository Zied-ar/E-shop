"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductList from "../components/ProductList";
import { PackageSearch, AlertTriangle, Cpu, Gem, Shirt, Grid3x3 } from "lucide-react";

const categories = [
  { label: "Tous", value: "", icon: Grid3x3 },
  { label: "Electronique", value: "electronics", icon: Cpu },
  { label: "Bijoux", value: "jewelery", icon: Gem },
  { label: "Homme", value: "men's clothing", icon: Shirt },
  { label: "Femme", value: "women's clothing", icon: Shirt },
];

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getProducts() {
      setLoading(true);
      setError(null);

      try {
        const url = activeCategory
          ? `https://fakestoreapi.com/products/category/${encodeURIComponent(
              activeCategory
            )}`
          : "https://fakestoreapi.com/products";

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error("Impossible de charger les produits");
        }

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Erreur:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [activeCategory]);

  function handleCategoryClick(value) {
    if (value) {
      router.push(`/products?category=${encodeURIComponent(value)}`);
    } else {
      router.push("/products");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <PackageSearch size={16} />
            Catalogue produits
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Decouvrez nos produits
          </h1>
          <p className="text-gray-500 mt-3 text-lg">
            {loading
              ? "Chargement du catalogue..."
              : `${products.length} produits disponibles`}
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(({ label, value, icon: Icon }) => {
            const isActive = activeCategory === value;
            return (
              <button
                key={label}
                onClick={() => handleCategoryClick(value)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                    : "bg-white border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                <Icon size={15} />
                {label}
              </button>
            );
          })}
        </div>

        {/* Loading state — skeleton grid */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="border rounded-xl p-4 animate-pulse bg-white shadow-sm"
              >
                <div className="h-40 bg-gray-200 rounded-lg mb-4" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center text-center py-20">
            <div className="bg-red-100 text-red-600 rounded-full p-4 mb-4">
              <AlertTriangle size={32} />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              Une erreur est survenue
            </h2>
            <p className="text-gray-500 mt-1">{error}</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            Aucun produit trouve dans cette categorie.
          </div>
        )}

        {/* Success state */}
        {!loading && !error && products.length > 0 && (
          <ProductList produits={products} />
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsContent />
    </Suspense>
  );
}