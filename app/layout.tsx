import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Griffin Partner Hub | Share Griffin",
  description: "Your home for sharing the Griffin Coffee experience, connecting with your community, and accessing partner resources.",
  applicationName: "Griffin Partner Hub",
  appleWebApp: { capable: true, title: "Griffin Hub", statusBarStyle: "default" },
  openGraph: {
    title: "Griffin Partner Hub | Share Griffin",
    description: "Partner tools, personal QR codes, sharing links, and resources.",
    images: [{ url: "/hero-gathering.png", width: 1200, height: 630, alt: "Griffin Coffee" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><body className="min-h-full flex flex-col">{children}<script dangerouslySetInnerHTML={{__html:`if ("serviceWorker" in navigator) { window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js"); }); }`}} /></body></html>;
}
