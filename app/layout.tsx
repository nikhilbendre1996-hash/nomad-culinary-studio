import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nomad Culinary Studio",
  description: "Scrollytelling infrastructure foundation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Font preload placeholder */}
      </head>
      <body>
        <div>{children}</div>
        {/* Analytics placeholder */}
      </body>
    </html>
  );
}
