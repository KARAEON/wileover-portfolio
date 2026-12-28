import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { portfolioContent } from "@/content/portfolio";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const portfolioTitle = `${portfolioContent.name} | ${portfolioContent.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.RENDER_EXTERNAL_URL ?? "https://wileover-portfolio.vercel.app"),
  title: {
    default: portfolioTitle,
    template: `%s | ${portfolioContent.name}`,
  },
  description: portfolioContent.seo.description,
  keywords: [...portfolioContent.seo.keywords],
  openGraph: {
    title: portfolioTitle,
    description: portfolioContent.seo.description,
    type: "website",
    siteName: `${portfolioContent.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioContent.seo.description,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#08131f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${sora.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
