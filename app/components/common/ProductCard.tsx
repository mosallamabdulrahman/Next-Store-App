"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Product } from "@app/types/product";
import {
  StarRating,
  HeartIcon,
  CompareIcon,
  EyeIcon,
  PlusIcon,
  MinusIcon,
  CartIcon,
  TrashIcon,
} from "@app/components/common/Icons";
import Image from "next/image";
import useCartStore from "@/lib/stores/cart";
import { useHydrated } from "@/lib/hooks/useHydrated";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const hydrated = useHydrated();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleFavorite = useCartStore((s) => s.toggleFavorite);
  const addToCart = useCartStore((s) => s.addToCart);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  const inFavorites = useCartStore((s) =>
    s.favorites.some((p) => p.id === product.id),
  );
  const rawQty = useCartStore(
    (s) => s.cart.find((p) => p.id === product.id)?.quantity ?? 0,
  );
  const qty = hydrated ? rawQty : 0;
  const isWishlisted = hydrated && inFavorites;

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const scheduleCollapse = () => {
    clearTimer();
    timerRef.current = setTimeout(() => setIsExpanded(false), 1500);
  };
  const handleFirstAdd = () => {
    clearTimer();
    setIsExpanded(true);
    addToCart(product);
  };
  const handleDecrease = () => {
    if (qty <= 1) {
      clearTimer();
      setIsExpanded(false);
    }
    updateQuantity(product.id, qty - 1);
  };

  useEffect(() => clearTimer, []);

  const primarySrc =
    product?.images?.[0]?.src ||
    product?.primaryImage?.src ||
    "/images/logo.svg";
  const secondarySrc = product?.images?.[1]?.src;
  const discountPercent =
    product.regularPrice > product.price && product.regularPrice > 0
      ? Math.round(
          ((product.regularPrice - product.price) / product.regularPrice) * 100,
        )
      : 0;

  return (
    <article className="group relative bg-white rounded-2xl border border-[#E5E0D8] p-3 sm:p-3.5 flex flex-col justify-between hover:border-[#0F3D3E]/40 hover:shadow-[0_14px_32px_-12px_rgba(15,61,62,0.12)] transition-all duration-300 ease-out">
      {/* Media Frame */}
      <div className="relative w-full aspect-[4/5] bg-[#F2EFE9]/65 rounded-xl overflow-hidden mb-3.5">
        <Link
          href={`/product/${product.slug}`}
          className="relative w-full h-full flex items-center justify-center p-4"
        >
          {/* Primary Image */}
          <Image
            src={primarySrc}
            alt={product?.images?.[0]?.alt || product.name}
            width={500}
            height={500}
            loading="lazy"
            className={`max-h-full max-w-full object-contain mix-blend-multiply transition-all duration-500 ease-out ${
              secondarySrc
                ? "group-hover:opacity-0 group-hover:scale-95"
                : "group-hover:scale-105"
            }`}
          />

          {/* Secondary Hover Swap Image */}
          {secondarySrc && (
            <Image
              src={secondarySrc}
              alt={`${product.name} alternate view`}
              width={500}
              height={500}
              loading="lazy"
              className="absolute inset-0 m-auto max-h-[85%] max-w-[85%] object-contain mix-blend-multiply opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out"
            />
          )}
        </Link>

        {/* Top Start Badges */}
        <div className="absolute top-2.5 start-2.5 z-10 flex flex-col items-start gap-1.5 pointer-events-none">
          {discountPercent > 0 && (
            <span className="bg-[#E85D3F] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs tabular-nums">
              -{discountPercent}%
            </span>
          )}
          {product?.categories?.[0] && (
            <span
              className={`text-[10px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full backdrop-blur-xs ${
                product.categories?.[0]?.name === "Sale"
                  ? "bg-[#E85D3F] text-white"
                  : product.categories?.[0]?.name === "Hot"
                    ? "bg-[#F4A261] text-[#18181B]"
                    : "bg-[#FAF9F6]/90 text-[#0F3D3E] border border-[#E5E0D8]"
              }`}
            >
              {product.categories?.[0]?.name.replace(/&amp;/g, "&")}
            </span>
          )}
        </div>

        {/* Floating Action Cluster */}
        <div className="absolute top-2.5 end-2.5 z-10 flex flex-col gap-1.5 sm:opacity-0 sm:translate-x-2 rtl:sm:-translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => toggleFavorite(product)}
            className={`w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-xs border border-[#E5E0D8] flex items-center justify-center transition-all active:scale-[0.95] cursor-pointer ${
              isWishlisted
                ? "text-[#E85D3F] border-[#E85D3F]/40"
                : "text-[#57534E] hover:text-[#E85D3F] hover:border-[#E85D3F]/30"
            }`}
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            aria-pressed={isWishlisted}
          >
            <HeartIcon
              className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>
          <button
            type="button"
            className="hidden sm:flex w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-xs border border-[#E5E0D8] text-[#57534E] hover:text-[#0F3D3E] hover:border-[#0F3D3E]/30 items-center justify-center transition-all active:scale-[0.95] cursor-pointer"
            title="Compare"
            aria-label="Compare"
          >
            <CompareIcon className="w-4 h-4" />
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="hidden sm:flex w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-xs border border-[#E5E0D8] text-[#57534E] hover:text-[#0F3D3E] hover:border-[#0F3D3E]/30 items-center justify-center transition-all active:scale-[0.95]"
            title="Quick View"
            aria-label="Quick View"
          >
            <EyeIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* Floating Cart Counter */}
        <div
          className="absolute bottom-2.5 start-2.5 z-10"
          onMouseEnter={() => {
            clearTimer();
            if (qty > 0) setIsExpanded(true);
          }}
          onMouseLeave={() => {
            if (qty > 0) scheduleCollapse();
          }}
        >
          {/* Morphing Pill Container */}
          <div
            className={`relative h-11 rounded-xl border transition-[width,background-color,border-color,box-shadow] duration-300 ease-out overflow-hidden flex items-center ${
              qty === 0
                ? "w-11 bg-white/95 backdrop-blur-xs border-[#E5E0D8] hover:border-[#0F3D3E] shadow-xs"
                : isExpanded
                  ? "w-[132px] bg-[#0F3D3E] border-transparent shadow-[0_8px_20px_-6px_rgba(15,61,62,0.55)]"
                  : "w-11 bg-[#0F3D3E] hover:bg-[#09292A] border-transparent shadow-[0_6px_18px_-6px_rgba(15,61,62,0.5)]"
            }`}
          >
            {/* State 1: Empty (+) */}
            <button
              type="button"
              onClick={handleFirstAdd}
              aria-label="Add to cart"
              tabIndex={qty === 0 ? 0 : -1}
              className={`absolute inset-0 flex items-center justify-center text-[#18181B] hover:text-[#0F3D3E] active:scale-[0.92] transition-all duration-200 cursor-pointer ${
                qty === 0
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-75 pointer-events-none"
              }`}
            >
              <PlusIcon className="w-5 h-5" />
            </button>

            {/* State 2: Collapsed In-Cart (Cart Icon) */}
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              aria-label={`In cart, ${qty} items`}
              tabIndex={qty > 0 && !isExpanded ? 0 : -1}
              className={`absolute inset-0 flex items-center justify-center text-[#FAF9F6] active:scale-[0.92] transition-all duration-200 cursor-pointer ${
                qty > 0 && !isExpanded
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-75 pointer-events-none"
              }`}
            >
              <CartIcon className="w-5 h-5" />
            </button>

            {/* State 3: Expanded Counter (- / Trash, qty, +) */}
            <div
              role="group"
              aria-label="Quantity controls"
              className={`w-[132px] shrink-0 h-full flex items-center justify-between text-[#FAF9F6] transition-opacity duration-200 ${
                qty > 0 && isExpanded
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <button
                type="button"
                onClick={handleDecrease}
                tabIndex={qty > 0 && isExpanded ? 0 : -1}
                aria-label={
                  qty === 1 ? "Remove from cart" : "Decrease quantity"
                }
                className="w-11 h-11 flex items-center justify-center hover:bg-[#09292A] active:scale-[0.9] transition-all cursor-pointer"
              >
                {qty === 1 ? (
                  <TrashIcon className="w-4 h-4" />
                ) : (
                  <MinusIcon className="w-4 h-4" />
                )}
              </button>
              <span className="min-w-7 text-center text-sm font-bold tabular-nums select-none">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(product.id, qty + 1)}
                tabIndex={qty > 0 && isExpanded ? 0 : -1}
                aria-label="Increase quantity"
                className="w-11 h-11 flex items-center justify-center hover:bg-[#09292A] active:scale-[0.9] transition-all cursor-pointer"
              >
                <PlusIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Floating Quantity Badge (visible when collapsed & in cart) */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-1.5 -end-1.5 min-w-5 h-5 px-1 rounded-full bg-[#E85D3F] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow-xs transition-all duration-200 ${
              qty > 0 && !isExpanded
                ? "opacity-100 scale-100"
                : "opacity-0 scale-50"
            }`}
          >
            {qty}
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-1 justify-between px-0.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E] mb-1">
            <span className="truncate font-medium">
              {product?.categories?.[0]?.name.replace(/&amp;/g, "&") ??
                "Essentials"}
            </span>
            <div className="flex items-center gap-1 font-semibold text-[#18181B] shrink-0 tabular-nums">
              <span className="text-[#F4A261]">★</span>
              <span>
                {product.averageRating
                  ? product.averageRating.toFixed(1)
                  : "5.0"}
              </span>
            </div>
          </div>

          <Link href={`/product/${product.slug}`} className="block mb-2">
            <h3 className="font-display text-sm font-bold text-[#18181B] group-hover:text-[#0F3D3E] transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="space-y-2 pt-2 border-t border-[#E5E0D8]/70">
          <StarRating rating={product.averageRating || 5} />

          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-base font-extrabold text-[#0F3D3E]">
                EGP {product.price}
              </span>
              {product.regularPrice > product.price && (
                <span className="text-xs text-[#57534E]/70 line-through">
                  {product.regularPrice}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
