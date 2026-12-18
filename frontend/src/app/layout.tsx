import type { Metadata } from "next";
import "./globals.css";
import "./board-interactions.css";
import "./typography.css";

export const metadata: Metadata = {
  title: "Orbit | Product launch board",
  description: "A clear, focused workspace for your next big thing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
