import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { ModalProvider } from "@/context/ModalContext";
import LoadingScreen from "@/components/LoadingScreen";
import CookieConsent from "@/components/CookieConsent";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import StickyCTA from "@/components/StickyCTA";
import BookConsultationModal from "@/components/BookConsultationModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Celestial Technologies | Enterprise Software Development & IT Consulting",
  description: "We build scalable websites, custom web applications, API integrations, cloud DevOps pipelines, and provide ongoing maintenance support to accelerate your digital transformation.",
  keywords: ["IT Consulting", "Software Development", "Web Application Development", "Custom Websites", "Cloud Solutions", "Next.js Development", "Figma UI/UX Design"],
  authors: [{ name: "Celestial Technologies" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      {/* Analytics placeholder */}
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              // Google Analytics Placeholder
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-XXXXXX');
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased text-text-light dark:text-text-dark bg-bg-light dark:bg-bg-dark transition-colors duration-300">
        <ThemeProvider>
          <ModalProvider>
            {/* Loading screen overlay */}
            <LoadingScreen />

            {/* Core page content */}
            {children}

            {/* Global interactive elements */}
            <BookConsultationModal />
            <CookieConsent />
            <WhatsAppButton />
            <ScrollToTop />
            <StickyCTA />
          </ModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
