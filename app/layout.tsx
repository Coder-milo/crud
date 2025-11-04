import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRUD App",
  description: "CRUD básico con Next.js, React y MongoDB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
