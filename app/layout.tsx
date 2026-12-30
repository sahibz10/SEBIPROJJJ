import type { Metadata } from "next";
import { Geist } from "next/font/google";
import SiteMotion from "@/app/components/site-motion";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HC JAIN EQUITY ADVISORY | Independent Investment Advice",
  description:
    "Personalised, fee-only investment advice for listed equities and mutual funds, built around each client's risk profile.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteMotion>{children}</SiteMotion>
      </body>
    </html>
  );
}
