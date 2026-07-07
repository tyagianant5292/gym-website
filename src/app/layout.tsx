import type { Metadata } from "next";
import { Inter, Anton } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tigergym.ae"),
  title: {
    default: `${site.name} — Hardcore Gym in ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Tiger Gym",
    "gym Abu Dhabi",
    "24 hour gym Abu Dhabi",
    "bodybuilding gym Abu Dhabi",
    "Al Hisn gym",
    "Mussafah gym",
    "personal trainer Abu Dhabi",
  ],
  openGraph: {
    title: `${site.name} — Hardcore Gym in ${site.city}`,
    description: site.description,
    type: "website",
    locale: "en_AE",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Hardcore Gym in ${site.city}`,
    description: site.description,
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
