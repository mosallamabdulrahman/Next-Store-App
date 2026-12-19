"use client";

import Image from "next/image";
import Link from "next/link";
import { MinusIcon, PlusIcon, XIcon } from "@app/components/common/Icons";
import useCartStore, { type CartItem as CartItemType } from "@/lib/stores/cart";
import { formatPrice } from "@/lib/utils/formatPrice";

type CartItemProps = {
  item: CartItemType;
  onClose: () => void;
};
export const CartItem = ({ item, onClose }: CartItemProps) => {
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const hasDiscount = item.regularPrice > item.price && item.regularPrice > 0;
  return (
    <article className="group relative bg-white border border-[#E5E0D8] rounded-2xl p-3 flex gap-3.5 hover:border-[#0F3D3E]/40 hover:shadow-[0_10px_24px_-12px_rgba(15,61,62,0.14)] transition-all duration-200">
      {/* Product Thumbnail */}
      <Link
        href={`/product/${item.slug}`}
        onClick={onClose}
        className="relative w-20 h-20 sm:w-22 sm:h-22 shrink-0 rounded-xl bg-[#F2EFE9]/75 border border-[#E5E0D8]/60 p-2 flex items-center justify-center overflow-hidden"
      >
        <Image
          src={item.primaryImage.src}
          alt={item.primaryImage.alt || item.name}
          width={88}
          height={88}
          className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Product Info + Controls */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#57534E] truncate">
              {item.categories?.[0]?.name ?? "Essentials"}
            </span>
            <Link
              href={`/product/${item.slug}`}
              onClick={onClose}
              className="font-display text-xs sm:text-[13px] font-bold text-[#18181B] hover:text-[#0F3D3E] transition-colors line-clamp-2 leading-snug mt-0.5"
            >
              {item.name}
            </Link>
          </div>

          {/* Remove Item Button (wire to removeFromCart) */}
          <button
            onClick={() => removeFromCart(item.id)}
            type="button"
            aria-label={`Remove ${item.name} from bag`}
            title="Remove item"
            className="w-7 h-7 shrink-0 rounded-lg text-[#57534E] hover:text-[#E85D3F] hover:bg-[#E85D3F]/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <XIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quantity Stepper + Line Price */}
        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#E5E0D8]/70">
          {/* Stepper (wire to updateQuantity) */}
          <div className="inline-flex items-center bg-[#FAF9F6] border border-[#E5E0D8] rounded-xl p-0.5">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.name}`}
              className="w-7 h-7 rounded-lg text-sm font-bold text-[#18181B] hover:bg-white hover:text-[#0F3D3E] active:scale-[0.95] flex items-center justify-center transition-all cursor-pointer"
            >
              <MinusIcon />
            </button>
            <span className="min-w-7 text-center text-xs font-bold text-[#18181B] tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.name}`}
              className="w-7 h-7 rounded-lg text-sm font-bold text-[#18181B] hover:bg-white hover:text-[#0F3D3E] active:scale-[0.95] flex items-center justify-center transition-all cursor-pointer"
            >
              <PlusIcon />
            </button>
          </div>

          {/* Price */}
          <div className="text-end tabular-nums">
            <span className="block text-sm font-extrabold text-[#0F3D3E] leading-tight">
              {formatPrice(item.price * item.quantity)}
            </span>
            {hasDiscount && (
              <span className="block text-[10px] text-[#57534E]/75 line-through leading-tight">
                {formatPrice(item.regularPrice * item.quantity)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
