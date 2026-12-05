import type { Metadata } from "next";
import { Sanchez, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const sanchez = Sanchez({
  variable: "--font-sanchez",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "XeroxMate Admin",
    template: "%s · XeroxMate Admin",
  },
  description:
    "Operations console for XeroxMate print hubs, orders, customers, and payouts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${sanchez.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-page font-body text-ink">
        {children}
      </body>
    </html>
  );
}
