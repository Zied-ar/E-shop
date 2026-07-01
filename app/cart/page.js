"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-white text-center px-6">
        <div className="bg-blue-100 text-blue-600 rounded-full p-5 mb-5">
          <ShoppingBag size={36} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          Votre panier est vide
        </h1>
        <p className="text-gray-500 mt-2 max-w-sm">
          Parcourez notre catalogue et ajoutez des produits pour les
          retrouver ici.
        </p>
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 mt-7 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-6 py-3 rounded-full shadow-sm hover:shadow-lg transition-all duration-300"
        >
          Decouvrir les produits
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Votre panier
          </h1>
          <button
            onClick={clearCart}
            className="text-sm text-gray-400 hover:text-red-500 transition-colors"
          >
            Vider le panier
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl shadow-sm p-4"
              >
                <div className="bg-gray-50 rounded-xl w-20 h-20 flex items-center justify-center shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-16 object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-blue-600 font-bold mt-1">
                    ${item.price}
                  </p>
                </div>

                <div className="flex items-center gap-2 border border-gray-200 rounded-full px-2 py-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <p className="w-16 text-right font-semibold text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mt-4"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Continuer mes achats
            </Link>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 h-fit">
            <h2 className="font-bold text-lg text-gray-900 mb-5">
              Resume de la commande
            </h2>

            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Sous-total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>Livraison</span>
              <span className="text-green-600 font-medium">Gratuite</span>
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-6">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-3 rounded-full shadow-sm hover:shadow-lg transition-all duration-300">
              Passer la commande
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}