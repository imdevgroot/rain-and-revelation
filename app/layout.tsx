import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import FadeInit from "./components/FadeInit";
import ThemeSwitcher from "./components/ThemeSwitcher";

export const metadata: Metadata = {
  title: "Rain & Revelation Publishing | Inspiring Faith Through Words",
  description: "Rain & Revelation Publishing is a Spirit-led publishing company dedicated to releasing God-breathed books that bring healing, deliverance, and transformation to the nations.",
  openGraph: {
    title: "Rain & Revelation Publishing",
    description: "Inspiring Faith Through Words — Spirit-led publishing, writing coaching, and manuscript services for Kingdom authors.",
    url: "https://rain-and-revelation-nupeeks.vercel.app",
    siteName: "Rain & Revelation Publishing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rain & Revelation Publishing",
    description: "Inspiring Faith Through Words",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
          window.addEventListener('load', function() { window.scrollTo(0, 0); });
          window.addEventListener('beforeunload', function() { window.scrollTo(0, 0); });
        ` }} />
      </head>
      <body>
        <Nav />
        <FadeInit />
        {children}
        <Footer />
        <ThemeSwitcher />
      </body>
    </html>
  );
}
