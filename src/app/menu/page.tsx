import type { Metadata } from "next";
import FullMenu from "../components/menu/FullMenu";


export const metadata: Metadata = {
  title: "Our Menu | Cafe Bonds",
  description:
    "Explore our signature coffees, freshly baked treats, tea and delicious bites at Cafe Bonds.",
};

export default function MenuPage() {
  return <FullMenu />;
}