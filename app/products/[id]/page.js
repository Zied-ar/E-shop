"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Check, AlertTriangle } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function getProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Produit introuvable");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl w-full mx-auto p-6 animate-pulse">
          <div className="h-80 bg-gray-200 rounded-2xl mb-6" />
          <div className="h-8 bg-gray-200 rounded w-2/3 mb-3" />
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-6" />
          <div className="h-4 bg-gray-200 rounded w-full mb-2" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-white text-center px-6">
        <div className="bg-red-100 text-red-600 rounded-full p-4 mb-4">
          <AlertTriangle size={32} />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">
          {error || "Produit introuvable"}
        </h2>
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 mt-6 bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700 hover:text-blue-600 font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
          Retour aux produits
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-8 sm:p-10">
          <div className="grid sm:grid-cols-2 gap-10 items-center">
            <div className="bg-gray-50 rounded-xl p-6 flex items-center justify-center h-80">
              <img
                src={product.image}
                alt={product.title}
                className="h-full object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="inline-block w-fit bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full mb-3 capitalize">
                {product.category}
              </span>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                {product.title}
              </h1>

              <p className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mt-4">
                ${product.price}
              </p>

              <p className="text-gray-500 mt-4 leading-relaxed">
                {product.description}
              </p>

              <button
                onClick={handleAddToCart}
                className={`mt-8 inline-flex items-center justify-center gap-2 font-medium px-6 py-3 rounded-full shadow-sm transition-all duration-300 ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white hover:shadow-lg"
                }`}
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Ajoute au panier
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} />
                    Ajouter au panier
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700 hover:text-blue-600 font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
            Retour aux produits
          </Link>
        </div>
      </div>
    </div>
  );
}