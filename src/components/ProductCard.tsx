"use client";
import Image from "next/image";

export interface Product {
  title: string;
  description: string;
  image: string;
  price: string | number;
  tag?: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="cursor-pointer group smooth relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 backdrop-blur shadow-sm hover:-translate-y-0.5 hover:shadow-lg active:shadow-lg focus:shadow-lg">
      {/* Badges */}
      {product.tag && (
        <div className="absolute left-3 top-3 z-10 flex gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold shadow/10 
            ${
              product.tag.toLowerCase().includes("sale")
                ? "bg-rose-600 text-white"
                : ""
            }
            ${
              product.tag.toLowerCase().includes("new")
                ? "bg-slate-800 text-white px-3 py-1 text-xs font-semibold shadow/10 dark:bg-slate-200 dark:text-slate-900"
                : ""
            }
            ${
              product.tag.toLowerCase().includes("out")
                ? "bg-slate-800 text-white"
                : ""
            }`}
          >
            {product.tag}
          </span>
        </div>
      )}

      <figure>
        {/* Optimized Next.js image */}
        <Image
          src={product.image}
          alt={product.title || "Product Image"}
          width={400}
          height={280}
          className="w-full h-[256px] object-cover"
          priority
        />
        <figcaption className="p-5 md:p-4">
          {/* Title */}
          <h2 className="text-xl font-bold text-center text-gray-900 dark:text-gray-100">
            {product.title}
          </h2>

          {/* Rating + Price */}
          <div className="mt-3 flex items-center justify-center gap-3">
            <div
              className="flex items-center text-yellow-500 dark:text-yellow-300"
              aria-label="Rating 4.7 out of 5 stars"
            >
              {/* 4 full stars */}
              {[...Array(4)].map((_, i) => (
                <svg
                  key={i}
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73z" />
                </svg>
              ))}

              {/* Half star */}
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <defs>
                  <linearGradient
                    id="halfStarGradient"
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    x2="100%"
                    y1="0"
                    y2="0"
                  >
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 
       12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73z"
                  className="text-gray-300 dark:text-gray-600"
                  fill="currentColor"
                />
                <path
                  d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 
       12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73z"
                  fill="url(#halfStarGradient)"
                  className="text-yellow-500 dark:text-yellow-300"
                />
              </svg>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              4.7 (1,284)
            </p>
          </div>

          {/* Description */}
          <p className="mt-3 text-center text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="text-2xl font-bold tracking-tight">
              {product.price}
            </span>
            <span className="text-sm line-through text-slate-400">₹8,499</span>
          </div>

          {/* CTA Button */}
          <button
            type="button"
            disabled={product.tag?.toLowerCase().includes("out")}
            className={`
             mt-5 w-full cursor-pointer smooth rounded-2xl px-4 py-3 font-[500] tracking-wide
             ${
               product.tag?.toLowerCase().includes("out")
                 ? "bg-gray-400 text-white cursor-not-allowed"
                 : "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90"
             }
             focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 dark:focus:ring-slate-700
            `}
          >
            {product.tag?.toLowerCase().includes("out")
              ? "Out of Stock"
              : "View More"}
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
