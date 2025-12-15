import type { Metadata } from "next";
import "./globals.css";
// import PrimeSSRProvider from "../prime-ssr-provider";

export const metadata: Metadata = {
  title: "Country Explorer",
  description: "PrimeReact + Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
         {children}
     </body>
    </html>
  );
}
