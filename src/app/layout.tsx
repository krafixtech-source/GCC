import type { Metadata } from "next";
import { Inter, Libre_Caslon_Text } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const libreCaslonText = Libre_Caslon_Text({
  variable: "--font-libre-caslon-text",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "GCC | Visa, Jobs, Legal & Business Services Across the Gulf",
  description: "GCC helps individuals and businesses relocate, work, and grow across UAE, Saudi Arabia, Qatar, Kuwait, Bahrain and Oman — visa, legal, business setup, education and job services.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${libreCaslonText.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#0F172A] font-sans selection:bg-cyan-500/20 selection:text-cyan-900">
        {children}
      </body>
    </html>
  );
}

