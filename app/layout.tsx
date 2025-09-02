import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Barra Norte",
  description:
    "Barra Norte - Beer & Grill en San Clemente del Tuyú. Hamburguesas artesanales, pizzas, tragos y tapas. Abierto miércoles a domingos de 19:00 a 00:30hs.",
  keywords:
    "bar, cerveza, hamburguesas, pizzas, San Clemente del Tuyú, Barra Norte, beer grill, tragos, tapas, cerveza artesanal",
  authors: [{ name: "Barra Norte" }],
  creator: "Barra Norte - Beer & Grill",
  publisher: "Barra Norte",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://barranorte.com",
    siteName: "Barra Norte - Beer & Grill",
    title: "Barra Norte - Beer & Grill | San Clemente del Tuyú",
    description:
      "🍔🍕 El mejor bar de San Clemente del Tuyú. Hamburguesas artesanales, pizzas, tragos y tapas en un ambiente único. ¡Miércoles a domingos de 19:00 a 00:30hs!",
    images: [
      {
        url: "/barra-norte-crowd-bw.png",
        width: 1200,
        height: 630,
        alt: "Barra Norte - Beer & Grill - El bar más popular de San Clemente del Tuyú",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barra Norte - Beer & Grill | San Clemente del Tuyú",
    description:
      "🍔🍕 El mejor bar de San Clemente del Tuyú. Hamburguesas artesanales, pizzas, tragos y tapas. ¡Miércoles a domingos de 19:00 a 00:30hs!",
    images: ["/barra-norte-crowd-bw.png"],
  },
  icons: {
    icon: "/barra-norte-logo.png",
    shortcut: "/barra-norte-logo.png",
    apple: "/barra-norte-logo.png",
  },
  manifest: "/manifest.json",
  other: {
    "google-site-verification": "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
