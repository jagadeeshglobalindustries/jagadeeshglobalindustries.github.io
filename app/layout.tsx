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
  title: "JGIX | Jagadeesh Global Industries — Technology Services",
  description: "JGIX helps businesses and startups build digital solutions, automate operations and turn ideas into reliable technology. Build. Automate. Scale.",
  metadataBase: new URL('https://jagadeeshglobalindustries.github.io/'),
  alternates: {
    canonical: '/',
  },
  keywords: [
    "JGIX",
    "Jagadeesh Global Industries",
    "Python automation",
    "website development",
    "software development",
    "Python automation",
    "Android application development",
    "Web3 development",
    "technical consulting",
  ],
  icons: {
    icon: '/230720207.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "JGIX — Technology That Moves Businesses Forward",
    description: "Technology services for businesses and startups, with JGIX product development alongside client work.",
    url: "https://jagadeeshglobalindustries.github.io/",
    siteName: "JGIX | Jagadeesh Global Industries",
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
    title: "JGIX — Technology That Moves Businesses Forward",
    description: "Build. Automate. Scale. Technology services for businesses and startups.",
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
    description: "JGIX provides technology services for businesses and startups and develops its own digital product ideas.",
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
        <div id="top" className="relative min-h-screen page-shell">
          <div className="absolute inset-0 pointer-events-none luxury-glow-gradient" />
          <div className="absolute inset-0 pointer-events-none bg-grid opacity-20" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}