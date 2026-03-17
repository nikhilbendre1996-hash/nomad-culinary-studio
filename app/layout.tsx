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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@1&family=Rethink+Sans:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div>{children}</div>
        {/* Analytics placeholder */}
      </body>
    </html>
  );
}
