import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";
import { FAQS } from "@/lib/faqs";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B2A4A",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  title: {
    default: "Advogada Previdenciária e Trabalhista | Isabella Cortez — Atendimento Online",
    template: "%s | Isabella Cortez Advocacia",
  },
  description:
    "Advogada previdenciária e trabalhista: aposentadorias e benefícios do INSS, verbas rescisórias e consultoria empresarial. Atendimento online em todo o Brasil. Fale com a Dra. Isabella Cortez (OAB/SP 525.315) pelo WhatsApp.",
  keywords: [
    "advogada previdenciária",
    "advogada trabalhista",
    "aposentadoria INSS",
    "benefícios do INSS",
    "revisão de benefício",
    "BPC LOAS",
    "verbas rescisórias",
    "advocacia empresarial",
    "atendimento jurídico online",
  ],
  authors: [{ name: "Isabella Cortez" }],
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Isabella Cortez Advocacia",
    title: "Advogada Previdenciária e Trabalhista | Isabella Cortez",
    description:
      "Aposentadorias e benefícios do INSS, direitos trabalhistas e consultoria empresarial. Atendimento online em todo o Brasil.",
    images: [
      {
        url: "/foto-hero.jpg",
        width: 854,
        height: 1280,
        alt: "Dra. Isabella Cortez — OAB/SP 525.315",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Isabella Cortez Advocacia",
    description:
      "Soluções jurídicas com atendimento humanizado para pessoas e empresas.",
    images: ["/foto-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: "Isabella Cortez",
  image: `${SITE_URL}/foto-hero.jpg`,
  logo: `${SITE_URL}/logo.svg`,
  telephone: "+55 16 99263-1754",
  url: SITE_URL,
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "Brasil" },
  availableLanguage: "pt-BR",
  identifier: "OAB/SP 525.315",
  address: {
    "@type": "PostalAddress",
    addressCountry: "BR",
  },
  knowsAbout: [
    "Direito Previdenciário",
    "Direito Trabalhista",
    "Direito Empresarial",
  ],
  sameAs: ["https://instagram.com/advogadaisabellacortez"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
        {children}
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
