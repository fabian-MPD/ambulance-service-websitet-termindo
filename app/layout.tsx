import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "IPS Más Vida - Servicio de Ambulancias | Atención Médica de Urgencias",
  description:
    "IPS Más Vida ofrece servicios profesionales de ambulancias y atención médica de urgencias 24/7. Nosotros te cuidamos con personal capacitado y equipos de última tecnología.",
  keywords:
    "ambulancias, servicios médicos, atención de urgencias, transporte médico, IPS, servicios de salud, ambulancias Colombia",
  authors: [{ name: "IPS Más Vida" }],
  creator: "IPS Más Vida",
  publisher: "IPS Más Vida",
  metadataBase: new URL("https://ipsmasvida.com"),
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://ipsmasvida.com",
    title: "IPS Más Vida - Servicio de Ambulancias Profesional",
    description:
      "Servicios de ambulancias y atención médica de urgencias 24/7. Personal capacitado y equipos de última tecnología.",
    siteName: "IPS Más Vida",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "IPS Más Vida Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPS Más Vida - Servicio de Ambulancias",
    description: "Servicios de ambulancias y atención médica de urgencias 24/7",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
  icons: {
    icon: [
      {
        url: "/logo.png",
        type: "image/png",
      },
    ],
    apple: "/logo.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
