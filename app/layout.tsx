import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next Login App",
  description: "Login system with Next.js, TypeScript and MongoDB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
