import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@/lib/analytics";
import "@/styles/globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CEAdmin Dashboard",
  description: "Admin dashboard for CE application",

  icons: {
    icon: [
      {
        url: "/image/logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/image/logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/image/logo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/image/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
