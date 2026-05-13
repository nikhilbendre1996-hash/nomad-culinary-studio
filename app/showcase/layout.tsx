import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Showcase | Nomad Culinary Studio",
  description:
    "Selected Nomad Culinary Studio work across e-commerce photography, product photography, restaurant content, and stop-motion animations.",
};

export default function ShowcaseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
