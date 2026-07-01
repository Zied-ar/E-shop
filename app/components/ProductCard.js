import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ id, image, title, price }) {
  return (
    <div className="group bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="h-40 flex items-center justify-center mb-4 overflow-hidden rounded-lg bg-gray-50">
        <img
          src={image}
          alt={title}
          className="h-36 object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h3 className="font-semibold text-gray-800 line-clamp-1">{title}</h3>
      <p className="text-blue-600 font-bold text-lg mt-1">${price}</p>

      <Link
        href={`/products/${id}`}
        className="mt-4 inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 w-full justify-center"
      >
        Voir détails
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}