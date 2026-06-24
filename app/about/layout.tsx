import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Nomad Culinary Studio | Food Content Experts Mumbai",
  description:
    "Meet the team — chefs turned content creators, cinematographers, and food stylists helping F&B brands tell better stories through world-class content.",
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
