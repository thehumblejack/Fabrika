import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fabrika Platform | Strategic Presentation",
  description: "Minimal animated presentation website for the Fabrika platform vision and roadmap."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
