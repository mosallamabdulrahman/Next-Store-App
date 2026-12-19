export const formatPrice = (amount: number) =>
  `EGP ${amount.toLocaleString("en-EG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
