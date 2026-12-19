import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

export const SearchIcon: React.FC<IconProps> = ({
  className = "w-5 h-5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({
  className = "w-5 h-5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const HeartIcon: React.FC<IconProps> = ({
  className = "w-5 h-5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const CompareIcon: React.FC<IconProps> = ({
  className = "w-5 h-5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </svg>
);

export const CartIcon: React.FC<IconProps> = ({
  className = "w-5 h-5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`rtl:rotate-180 ${className}`}
    {...props}
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({
  className = "w-5 h-5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export const EyeIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const StarIcon: React.FC<IconProps & { filled?: boolean }> = ({
  filled = true,
  className = "w-3.5 h-3.5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const StarRating: React.FC<{
  rating: number;
  max?: number;
  className?: string;
  showNumber?: boolean;
}> = ({
  rating,
  max = 5,
  className = "flex items-center gap-0.5",
  showNumber = false,
}) => {
  return (
    <div className={className}>
      <div className="flex items-center text-[#F4A261]">
        {[...Array(max)].map((_, i) => (
          <StarIcon
            key={i}
            filled={i < Math.floor(rating)}
            className={`w-3.5 h-3.5 ${
              i < Math.floor(rating)
                ? "fill-[#F4A261] text-[#F4A261]"
                : "fill-transparent text-[#E5E0D8]"
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-xs font-semibold text-[#57534E] ms-1.5 tabular-nums">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export const FlashIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const MailIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const CommentsIcon: React.FC<IconProps> = ({
  className = "w-3.5 h-3.5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

export const UserCircleIcon: React.FC<IconProps> = ({
  className = "w-3.5 h-3.5",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// Sidebar Category Specific Icons
export const PhoneDeviceIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

export const LaptopIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
  </svg>
);

export const CpuIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="14" x2="23" y2="14" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="14" x2="4" y2="14" />
  </svg>
);

export const GamepadIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="6" y1="12" x2="10" y2="12" />
    <line x1="8" y1="10" x2="8" y2="14" />
    <line x1="15" y1="13" x2="15.01" y2="13" />
    <line x1="18" y1="11" x2="18.01" y2="11" />
    <rect x="2" y="6" width="20" height="12" rx="6" />
  </svg>
);

export const ApplianceIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <line x1="4" y1="10" x2="20" y2="10" />
    <line x1="10" y1="6" x2="10" y2="7" />
    <line x1="10" y1="15" x2="10" y2="17" />
  </svg>
);

export const TvIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect width="20" height="15" x="2" y="7" rx="2" />
    <polyline points="17 2 12 7 7 2" />
  </svg>
);

export const CameraIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

export const ContactIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 2v4" />
    <path d="M8 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </svg>
);

export const HeadphonesIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
  </svg>
);

// Payment Method Icons
export const VisaIcon: React.FC<IconProps> = ({
  className = "h-5 w-auto",
  ...props
}) => (
  <svg viewBox="0 0 48 32" fill="none" className={className} {...props}>
    <rect width="48" height="32" rx="4" fill="#ffffff" stroke="#e5e7eb" />
    <path
      d="M18.8 21.5h-2.9l1.8-11h2.9l-1.8 11zm11.7-10.7c-.6-.2-1.5-.5-2.6-.5-2.9 0-4.9 1.5-4.9 3.7 0 1.6 1.5 2.5 2.6 3 1.1.5 1.5.9 1.5 1.4 0 .7-.9 1.1-1.7 1.1-1.2 0-1.8-.2-2.8-.6l-.4-.2-.4 2.5c.7.3 2 .6 3.3.6 3.1 0 5.1-1.5 5.1-3.9 0-1.3-.8-2.3-2.5-3.1-.1-.5-1.7-.9-1.7-1.4 0-.5.5-.9 1.6-.9 1 0 1.7.2 2.2.4l.3.1.4-2.7zm7.8 0h-2.2c-.7 0-1.2.2-1.5.9l-4.3 10.1h3l.6-1.7h3.7l.3 1.7h2.7l-2.3-11zm-3.3 6.9l1.5-4.1.9 4.1h-2.4zm-14.8-6.9l-2.8 7.5-.3-1.5c-.5-1.7-2.1-3.6-3.9-4.5l2.5 9.5h3l4.5-11h-3z"
      fill="#1A1F71"
    />
  </svg>
);

export const MastercardIcon: React.FC<IconProps> = ({
  className = "h-5 w-auto",
  ...props
}) => (
  <svg viewBox="0 0 48 32" fill="none" className={className} {...props}>
    <rect width="48" height="32" rx="4" fill="#ffffff" stroke="#e5e7eb" />
    <circle cx="19" cy="16" r="8" fill="#EB001B" />
    <circle cx="29" cy="16" r="8" fill="#F79E1B" fillOpacity="0.85" />
  </svg>
);

export const PaypalIcon: React.FC<IconProps> = ({
  className = "h-5 w-auto",
  ...props
}) => (
  <svg viewBox="0 0 48 32" fill="none" className={className} {...props}>
    <rect width="48" height="32" rx="4" fill="#ffffff" stroke="#e5e7eb" />
    <path
      d="M16 8.5h6.5c3.2 0 5.5 1.8 5 5-.6 3.8-3.4 5.5-6.6 5.5h-2l-1.4 8h-4l2.5-18.5z"
      fill="#003087"
    />
    <path
      d="M19 12.5h5.5c2.8 0 4.7 1.5 4.3 4.2-.5 3.3-2.9 4.8-5.6 4.8h-1.8l-1.2 7h-3.4l2.2-16z"
      fill="#0079C1"
      fillOpacity="0.8"
    />
  </svg>
);

export const ApplePayIcon: React.FC<IconProps> = ({
  className = "h-5 w-auto",
  ...props
}) => (
  <svg viewBox="0 0 48 32" fill="none" className={className} {...props}>
    <rect width="48" height="32" rx="4" fill="#111827" />
    <path
      d="M18.8 13.9c-.3.4-.8.7-1.3.7-.1-.5.1-1.1.4-1.5.3-.4.8-.6 1.3-.7.1.5-.1 1.1-.4 1.5zm1.3 6.6c-.3.5-.6 1-1.1 1-.5 0-.7-.3-1.3-.3s-.8.3-1.3.3c-.5 0-.9-.5-1.2-1-1-1.5-1-3.6 0-5.1.5-.8 1.3-1.3 2.1-1.3.6 0 1 .3 1.4.3.4 0 .7-.3 1.4-.3.8 0 1.5.4 2 .1-1.4 1.1-1.6 3.1-.3 4.6l-.3.5zm4.8.9h-1.4v-8.2h2.5c1.8 0 2.8 1 2.8 2.5 0 1.6-1.1 2.6-2.8 2.6h-1.1v3.1zm0-4.3h1c1 0 1.5-.5 1.5-1.3 0-.8-.5-1.3-1.5-1.3h-1v2.6zm6.6 4.4c-1.3 0-2.3-1-2.3-2.4 0-1.4 1-2.4 2.3-2.4.7 0 1.3.3 1.7.8v-.7h1.3v4.6h-1.3v-.6c-.4.5-1 .7-1.7.7zm.2-1.1c.7 0 1.3-.6 1.3-1.3 0-.7-.6-1.3-1.3-1.3-.7 0-1.3.6-1.3 1.3 0 .7.6 1.3 1.3 1.3zm6.3 3.3l-1.3-3.7-1.3-4.2h1.4l.7 2.6.7 2.4.7-2.4.7-2.6h1.4l-2.8 7.9h-1.5z"
      fill="#ffffff"
    />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  ...props
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);
