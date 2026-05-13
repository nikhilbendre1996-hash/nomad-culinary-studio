import type { Metadata } from "next";
import "./globals.css";
import CursorWrapper from "@/components/ui/cursor-wrapper";
import { TransitionProvider } from "@/components/layout/TransitionContext";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ConvexClientProvider from "@/components/ConvexClientProvider";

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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@1&family=Rethink+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <ConvexClientProvider>
          <SmoothScroll>
            <CursorWrapper>
              <TransitionProvider>
                <div>{children}</div>
              </TransitionProvider>
            </CursorWrapper>
          </SmoothScroll>
        </ConvexClientProvider>
        {/* Analytics placeholder */}
      </body>
    </html>
  );
}
