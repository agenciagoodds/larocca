import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { getSiteContent } from "@/lib/site-content";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Rocca Comex | O melhor do mundo para seu negócio",
  description:
    "Ingredientes importados, sabor autêntico e excelência em cada detalhe. Atendendo pizzarias, restaurantes e chefs que valorizam tradição, qualidade e procedência.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = getSiteContent();

  return (
    <html lang="pt-BR" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        {children}
        <WhatsAppFloat href={content.contact.whatsapp.urlWithMessage} />
      </body>
    </html>
  );
}
