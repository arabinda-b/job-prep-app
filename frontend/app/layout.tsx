import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Interview Prep", template: "%s | Interview Prep" },
  description: "Interview preparation tracks for software engineers.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/">Interview Prep</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}