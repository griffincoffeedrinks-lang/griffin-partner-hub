import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Griffin Coffee | Coffee Worth Gathering For",
  description:
    "Premium coffee for the moments that matter. Discover Griffin Coffee and find your roast.",
  openGraph: {
    title: "Griffin Coffee | Coffee Worth Gathering For",
    description:
      "Premium coffee for the moments that matter. Discover Griffin Coffee and find your roast.",
    images: [
      {
        url: "/hero-gathering.png",
        width: 1200,
        height: 630,
        alt: "Griffin Coffee — Coffee Worth Gathering For",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Griffin Coffee | Coffee Worth Gathering For",
    description:
      "Premium coffee for the moments that matter. Discover Griffin Coffee and find your roast.",
    images: ["/hero-gathering.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  {children}

  <script
    dangerouslySetInnerHTML={{
      __html: `
        if ("serviceWorker" in navigator) {
          window.addEventListener("load", function () {
            navigator.serviceWorker.register("/sw.js");
          });
        }
      `,
    }}
  />
</body>
    </html>
  );
}
