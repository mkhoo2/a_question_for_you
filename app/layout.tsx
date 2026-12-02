import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const name = process.env.NEXT_PUBLIC_NAME?.trim() || "Alex";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A question for you",
  description: `A special question for ${name}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bricolage.className}>
      <body>{children}</body>
    </html>
  );
}
