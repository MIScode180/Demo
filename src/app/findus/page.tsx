import type { Metadata } from "next";
import FindUsPage from "./../components/findus/FindUs";

export const metadata: Metadata = {
  title: "Visit Us | Cafe Bonds",
  description:
    "Find Cafe Bonds, explore our opening hours, get directions, and plan your next coffee visit.",
};

export default function Page() {
  return <FindUsPage />;
}