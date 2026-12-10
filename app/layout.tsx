import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-display",
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: "JGIX | Jagadeesh Global Industries — Automation, Websites & AI Solutions",
  description: "JGIX, also known as Jagadeesh Global Industries, builds practical digital solutions: Python automation, website development, bug fixing, API integration, database setup, AI chatbots, WordPress, and basic Web3 services.",
  metadataBase: new URL('https://jagadeeshglobalindustries.github.io'),
  alternates: {
    canonical: '/',
  },
  keywords: [
    "JGIX",
    "Jagadeesh Global Industries",
    "Python automation",
    "website development",
    "AI chatbot development",
    "API integration",
  ],
  openGraph: {
    title: "JGIX | Jagadeesh Global Industries",
    description: "JGIX delivers practical automation, website, API, AI chatbot, WordPress, and Web3 solutions for real businesses.",
    url: "https://jagadeeshglobalindustries.github.io",
    siteName: "JGIX - Jagadeesh Global Industries",
    images: [
      {
        url: "/230720207.png",
        width: 1200,
        height: 630,
        alt: "JGIX - Build. Automate. Scale.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JGIX | Jagadeesh Global Industries",
    description: "Python automation, website development, API integrations, AI chatbots, WordPress, and basic Web3 services.",
    images: ["/230720207.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "JGIX",
    alternateName: "Jagadeesh Global Industries",
    url: "https://jagadeeshglobalindustries.github.io",
    logo: "https://jagadeeshglobalindustries.github.io/230720207.png",
    description: "JGIX, also known as Jagadeesh Global Industries, provides Python automation, website development, API integration, database setup, AI chatbot, WordPress, and Web3 services.",
    email: "official.jgix@gmail.com",
    areaServed: "Worldwide",
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} bg-slate-950 text-white overflow-x-hidden font-inter`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <div className="relative min-h-screen page-shell">
          <div className="absolute inset-0 pointer-events-none luxury-glow-gradient" />
          <div className="absolute inset-0 pointer-events-none bg-grid opacity-20" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}