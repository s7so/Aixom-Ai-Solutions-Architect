import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aixom Ai Solutions Architect — Architecting Visual Intelligence",
  description:
    "Aixom Ai Solutions Architect pioneers state-of-the-art AI-driven visual innovation — high-end artistic imagery, professional video production, and social-media-optimized creative for brands that demand precision and artistry.",
  keywords: [
    "Aixom Ai",
    "AI visual innovation",
    "AI artistry",
    "AI image generation",
    "AI video production",
    "social media creative",
    "visual design studio",
    "brand visual identity",
    "AI solutions architect",
  ],
  authors: [{ name: "Aixom Ai Solutions Architect" }],
  creator: "Aixom Ai Solutions Architect",
  openGraph: {
    title: "Aixom Ai Solutions Architect — Architecting Visual Intelligence",
    description:
      "State-of-the-art AI-driven visual innovation: high-end artistic imagery, professional video production, and social-media-optimized creative.",
    siteName: "Aixom Ai Solutions Architect",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aixom Ai Solutions Architect",
    description:
      "State-of-the-art AI-driven visual innovation: high-end artistic imagery, professional video production, and social-media-optimized creative.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
