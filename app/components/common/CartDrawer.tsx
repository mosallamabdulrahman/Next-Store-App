"use client";

import useCartStore, {
  selectCartCount,
  selectCartSubtotal,
} from "@/lib/stores/cart";
import {
  CartIcon,
  ChevronRightIcon,
  XIcon,
} from "@app/components/common/Icons";
import Link from "next/link";
import { CartItem } from "@app/components/common/CartItem";
import { useUIStore } from "@/lib/stores/ui";
import { useHydrated } from "@/lib/hooks/useHydrated";
import { formatPrice } from "@/lib/utils/formatPrice";

export const CartDrawer = () => {
  const hydrated = useHydrated();
  const rawCart = useCartStore((s) => s.cart);
  const rawCount = useCartStore(selectCartCount);
  const rawSubtotal = useCartStore(selectCartSubtotal);

  const cartItems = hydrated ? rawCart : [];
  const cartCount = hydrated ? rawCount : 0;
  const subtotal = hydrated ? rawSubtotal : 0;
  const isCartOpen = useUIStore((s) => s.isCartOpen);
  const closeCart = useUIStore((s) => s.closeCart);
  return (
    <>
      {/* Tactile Slide-Over Cart Drawer */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-50 bg-[#18181B]/45 backdrop-blur-xs transition-opacity duration-300 ${
          isCartOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className={`fixed inset-y-0 end-0 z-50 w-full max-w-md bg-[#FAF9F6] border-s border-[#E5E0D8] shadow-2xl transition-transform duration-300 ease-out flex flex-col justify-between ${
          isCartOpen
            ? "translate-x-0"
            : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#E5E0D8] bg-[#FAF9F6]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <h2 className="font-display text-lg font-bold text-[#18181B] tracking-tight">
                Your Shopping Bag
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F2EFE9] border border-[#E5E0D8] text-[11px] font-bold text-[#0F3D3E] tabular-nums shrink-0">
                {cartCount}
              </span>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-xl border border-[#E5E0D8] bg-white text-[#18181B] hover:border-[#0F3D3E] active:scale-[0.95] transition-all cursor-pointer shrink-0"
              aria-label="Close bag"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="mt-3.5 bg-[#F2EFE9]/80 border border-[#E5E0D8] rounded-2xl px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="font-semibold text-[#0F3D3E]">
                Free express shipping unlocked
              </span>
              <span className="font-bold text-[#E85D3F] tabular-nums">
                100%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#E5E0D8] overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#0F3D3E] to-[#E85D3F]" />
            </div>
          </div>
        </div>

        {/* Drawer Body: Empty State OR Cart Items List */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F2EFE9] border border-[#E5E0D8] flex items-center justify-center text-[#0F3D3E] mb-4">
              <CartIcon className="w-7 h-7" />
            </div>
            <h3 className="font-display text-base font-bold text-[#18181B]">
              Your bag is empty
            </h3>
            <p className="text-xs text-[#57534E] mt-1.5 max-w-xs leading-relaxed">
              Explore our curated electronics, audio systems, and modern home
              essentials.
            </p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E85D3F] hover:bg-[#D1492B] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider transition-all"
            >
              <span>Browse Collection</span>
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-3">
            {cartItems.map((item) => {
              return <CartItem key={item.id} item={item} onClose={closeCart} />;
            })}
          </div>
        )}

        {/* Drawer Footer */}
        <div className="p-5 sm:p-6 border-t border-[#E5E0D8] bg-[#F2EFE9]/75 space-y-3.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#57534E]">Shipping</span>
              <span className="font-semibold text-[#0F3D3E]">Free</span>
            </div>
            <div className="flex items-center justify-between text-sm pt-1.5 border-t border-[#E5E0D8]/80">
              <span className="font-semibold text-[#18181B]">Subtotal</span>
              <span className="font-display text-base font-extrabold text-[#0F3D3E] tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full inline-flex items-center justify-center gap-2 min-h-11 rounded-xl bg-[#E85D3F] hover:bg-[#D1492B] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-all"
            >
              <span>Proceed to Checkout</span>
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/shop"
              onClick={closeCart}
              className="w-full inline-flex items-center justify-center min-h-10 rounded-xl bg-white hover:bg-[#FAF9F6] border border-[#E5E0D8] hover:border-[#0F3D3E] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};
