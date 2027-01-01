import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getSession } from "@/lib/auth";
import Theme from "./theme";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import User from "@/components/ui/user";
import Streak from "@/components/streak";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Home | MacVG",
  description:
    "MacVG is the best online gaming platform on the web! Play 500+ free unblocked games on MacVG! From action and puzzle to retro classics, enjoy online gaming anytime, anywhere.",
  authors: [{ name: "MacWeb", url: "https://macweb.app" }],
  openGraph: {
    title: "MacVG",
    description:
      "MacVG is the best online gaming platform on the web! Play 500+ free unblocked games on MacVG! From action and puzzle to retro classics, enjoy online gaming anytime, anywhere.",
    url: "https://macvg.macweb.app",
    siteName: "MacVG",
    images: [
      {
        url: "/logo.png",
        width: 200,
        height: 200,
      },
    ],
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  return (
    <html suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <Theme>
          <Nav user={session?.user}>
            <User />
          </Nav>
          {children}
          <Footer user={session?.user} />
        </Theme>
      </body>
      <GoogleAnalytics gaId="G-Y71QM9DR66" />
      <Streak user={session?.user} />
    </html>
  );
}
