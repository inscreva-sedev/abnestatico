import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import { ContentProvider } from "@/lib/ContentContext";
import CookieConsent from "@/components/CookieConsent";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abnafrobiznetwork.com"),
  title: "AfroBiz Network (ABN) – Ecossistema africano de empreendedorismo e negócios",
  description:
    "Formação, mentoria, incubação, clientes e parceiros para o seu negócio crescer em Moçambique, Angola, Guiné-Bissau, São Tomé e Príncipe e Cabo Verde.",
  icons: {
    icon: "/abn-logo.png",
    shortcut: "/abn-logo.png",
    apple: "/abn-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`${playfair.variable} ${jakarta.variable}`}>
      <body>
        <ContentProvider>
          <LanguageProvider>
            {children}
            <CookieConsent />
          </LanguageProvider>
        </ContentProvider>
      </body>
    </html>
  );
}
