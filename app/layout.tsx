import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Stephanie Clark Rhoe, PhD, MSW | Expert, Author & Christian Life Coach",
  description: "Dr. Stephanie Clark Rhoe is a Social Emotional Learning expert, Christian life coach, author, and advocate for mental health and public policy reform in Southern California.",
  openGraph: {
    title: "Dr. Stephanie Clark Rhoe, PhD, MSW",
    description: "Expert, Author & Christian Life Coach — Empowering lives through faith, education, and social emotional learning.",
    url: "https://www.thisisdrstephanie.com",
    siteName: "Dr. Stephanie Clark Rhoe",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Stephanie Clark Rhoe, PhD, MSW",
    description: "Expert, Author & Christian Life Coach",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Disable browser scroll restoration so refresh always starts at top */}
        <script dangerouslySetInnerHTML={{ __html: `
          if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
          window.addEventListener('load', function() { window.scrollTo(0, 0); });
          window.addEventListener('beforeunload', function() { window.scrollTo(0, 0); });
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
