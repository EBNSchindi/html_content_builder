import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HTML Content Builder",
  description: "Build and preview HTML components with live editing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
