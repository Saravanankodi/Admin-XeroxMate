import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const sanchez = localFont({
  src: "./fonts/sanchez-latin.woff2",
  variable: "--font-sanchez",
  weight: "400",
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
