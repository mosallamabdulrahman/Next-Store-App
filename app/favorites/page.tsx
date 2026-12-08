import type { Metadata } from "next";
import FavoritesClient from "@app/components/shop/FavoritesClient";

export const metadata: Metadata = {
  title: "Favorites | Mosalam Store",
  description:
    "Your saved smartphones, computing hardware, and modern home essentials at Mosalam Store.",
};

export default function FavoritesPage() {
  return <FavoritesClient />;
}
