import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import AppThemeProvider from "../components/theme-provider"
import { controlDoc } from "@/lib/apps/control-doc"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://controldoc.app"),
  title: controlDoc.seo.title,
  description: controlDoc.seo.description,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen`}>
        <AppThemeProvider>
          <Header />
          <main className="w-full max-w-full mx-auto">
            {children}
          </main>
          <Footer />
        </AppThemeProvider>
      </body>
    </html>
  )
}
