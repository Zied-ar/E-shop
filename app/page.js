import Link from "next/link";
import { ArrowRight, Sparkles, Truck, ShieldCheck, Cpu, Gem, Shirt } from "lucide-react";
import ProductCard from "./components/ProductCard";

const categories = [
  { label: "Electronique", value: "electronics", icon: Cpu },
  { label: "Bijoux", value: "jewelery", icon: Gem },
  { label: "Homme", value: "men's clothing", icon: Shirt },
  { label: "Femme", value: "women's clothing", icon: Shirt },
];

async function getFeaturedProducts() {
  const res = await fetch("https://fakestoreapi.com/products?limit=4");
  if (!res.ok) return [];
  return res.json();
}

export default async function HomePage() {
  const products = await getFeaturedProducts();

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/60 to-white -z-10" />

        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Sparkles size={15} />
              Nouvelle selection chaque semaine
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Des produits qui
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                trouvent leur place
              </span>
              chez vous.
            </h1>

            <p className="text-gray-500 text-lg mt-6 max-w-md leading-relaxed">
              Electronique, bijoux et vetements selectionnes avec soin.
              Une boutique simple, rapide, et pensee pour vous faire
              gagner du temps.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-6 py-3.5 rounded-full shadow-sm hover:shadow-lg transition-all duration-300"
              >
                Decouvrir les produits
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/products"
                className="text-gray-700 hover:text-blue-600 font-medium px-2 py-3.5 transition-colors"
              >
                Voir les categories
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 mt-10 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Truck size={16} className="text-blue-500" />
                Livraison rapide
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <ShieldCheck size={16} className="text-blue-500" />
                Paiement securise
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Sparkles size={16} className="text-blue-500" />
                4 categories, des dizaines d&apos;articles
              </div>
            </div>
          </div>

          <div className="relative h-[420px] hidden lg:block">
            <div className="absolute top-0 left-8 w-56 h-64 bg-white border border-gray-100 rounded-2xl shadow-xl p-6 -rotate-6 animate-float-slow flex items-center justify-center">
              {products[0] && (
                <img
                  src={products[0].image}
                  alt=""
                  className="max-h-full object-contain"
                />
              )}
            </div>
            <div className="absolute top-24 right-0 w-52 h-60 bg-white border border-gray-100 rounded-2xl shadow-xl p-6 rotate-6 animate-float flex items-center justify-center">
              {products[1] && (
                <img
                  src={products[1].image}
                  alt=""
                  className="max-h-full object-contain"
                />
              )}
            </div>
            <div className="absolute bottom-0 left-24 w-48 h-52 bg-white border border-gray-100 rounded-2xl shadow-xl p-6 rotate-3 animate-float-slow flex items-center justify-center">
              {products[2] && (
                <img
                  src={products[2].image}
                  alt=""
                  className="max-h-full object-contain"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Parcourir par categorie
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map(({ label, value, icon: Icon }) => (
            <Link
              key={label}
              href={`/products?category=${encodeURIComponent(value)}`}
              className="group flex flex-col items-center justify-center gap-3 bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-2xl py-8 transition-all duration-200"
            >
              <div className="bg-white group-hover:bg-blue-100 p-3 rounded-full shadow-sm transition-colors duration-200">
                <Icon size={22} className="text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUITS POPULAIRES */}
      {products.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Produits populaires
            </h2>
            <Link
              href="/products"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              Tout voir
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                title={product.title}
                price={product.price}
              />
            ))}
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl px-8 py-14 sm:px-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Prêt a trouver votre prochain coup de coeur ?
          </h2>
          <p className="text-blue-100 mt-3 max-w-lg mx-auto">
            Parcourez l&apos;ensemble de notre catalogue et trouvez exactement
            ce qu&apos;il vous faut.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-medium px-6 py-3 rounded-full mt-7 shadow-sm transition-colors duration-200"
          >
            Voir tous les produits
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(6deg); }
          50% { transform: translateY(-12px) rotate(6deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50% { transform: translateY(-10px) rotate(-6deg); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-float, .animate-float-slow {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}