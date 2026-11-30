import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etudiant TypeORM",
  description: "Minimal Next.js client for the NestJS TypeORM API",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
