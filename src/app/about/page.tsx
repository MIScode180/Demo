import type { Metadata } from "next";
import AboutPage from "./../components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Cafe Bonds",
  description:
    "Discover the story behind Cafe Bonds, our love for coffee, warm connections and everyday comfort.",
};

export default function Page() {
  return <AboutPage />;
}