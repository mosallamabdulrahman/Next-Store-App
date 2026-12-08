import { createPortal } from "react-dom";
import { HeartIcon, XIcon } from "@app/components/common/Icons";

type Props = {
  handleConfirmClear: () => void;
  onClose: () => void;
};

export default function ConfirmClearFavoritesModal({
  handleConfirmClear,
  onClose,
}: Props) {
  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="clear-favorites-title"
      className="fixed inset-0 z-[60] bg-[#18181B]/45 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-md bg-[#FAF9F6] border border-[#E5E0D8] rounded-3xl p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(15,61,62,0.25)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute top-4 end-4 w-9 h-9 rounded-full bg-white border border-[#E5E0D8] text-[#57534E] hover:text-[#18181B] hover:border-[#0F3D3E]/40 flex items-center justify-center transition-all active:scale-[0.95] cursor-pointer"
        >
          <XIcon className="w-4 h-4" />
        </button>

        {/* Icon Emblem */}
        <div className="w-14 h-14 rounded-2xl bg-[#F2EFE9] border border-[#E5E0D8] flex items-center justify-center mb-5">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E0D8] shadow-xs flex items-center justify-center">
            <HeartIcon className="w-5 h-5 text-[#E85D3F]" />
          </div>
        </div>

        {/* Copy */}
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#E85D3F] rounded-full" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F3D3E]">
              Confirm Action
            </span>
          </div>

          <h2
            id="clear-favorites-title"
            className="font-display text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight"
          >
            Clear all favorites?
          </h2>

          <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
            This will remove all saved items from your wishlist. You can always
            add them back later.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5 pt-4 border-t border-[#E5E0D8]">
          <button
            onClick={onClose}
            type="button"
            className="w-full sm:w-auto min-h-11 px-5 py-2.5 rounded-xl bg-white hover:bg-[#F2EFE9] border border-[#E5E0D8] hover:border-[#0F3D3E] text-xs font-semibold text-[#18181B] transition-all active:scale-[0.98] cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleConfirmClear}
            className="w-full sm:w-auto min-h-11 px-5 py-2.5 rounded-xl bg-[#E85D3F] hover:bg-[#D1492B] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-all active:scale-[0.98] cursor-pointer"
          >
            Yes, Clear All
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
