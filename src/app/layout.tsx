import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// GANTI dengan domain resmi kelurahan nanti
// contoh: https://bukitharapan.parepare.go.id/kartu-gizi
const siteUrl = "https://kartu-gizi-bukit-harapan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Kartu Pantau Gizi Balita Digital | Kelurahan Bukit Harapan",
    template: "%s | Kelurahan Bukit Harapan",
  },

  description:
    "Kartu Pantau Gizi Balita Digital merupakan layanan resmi Kelurahan Bukit Harapan, Kecamatan Soreang, Kota Parepare untuk memantau pertumbuhan balita berdasarkan data posyandu. Menyajikan grafik berat badan, tinggi badan, riwayat pengukuran, dan status risiko stunting secara digital.",

  keywords: [
    // lokasi & instansi
    "Kelurahan Bukit Harapan",
    "Kecamatan Soreang",
    "Kota Parepare",
    "Posyandu Bukit Harapan",

    // topik utama
    "kartu gizi balita",
    "pantau gizi balita",
    "pertumbuhan balita",
    "kesehatan balita",
    "stunting",
    "pencegahan stunting",

    // layanan digital
    "posyandu digital",
    "layanan kesehatan kelurahan",
    "data gizi balita",
    "pemantauan tumbuh kembang anak",
  ],

  authors: [
    {
      name: "Kelurahan Bukit Harapan",
      url: siteUrl,
    },
  ],

  creator: "Kelurahan Bukit Harapan",
  publisher: "Pemerintah Kelurahan Bukit Harapan",

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Kelurahan Bukit Harapan",
    title:
      "Kartu Pantau Gizi Balita Digital | Kelurahan Bukit Harapan",
    description:
      "Layanan resmi Kelurahan Bukit Harapan untuk pemantauan pertumbuhan dan gizi balita berbasis data posyandu dalam upaya pencegahan stunting di Kota Parepare.",
    images: [
      {
        url: "/og-kartu-gizi-bukit-harapan.png",
        width: 1200,
        height: 630,
        alt: "Kartu Pantau Gizi Balita Digital Kelurahan Bukit Harapan",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Kartu Pantau Gizi Balita Digital | Kelurahan Bukit Harapan",
    description:
      "Pemantauan pertumbuhan dan gizi balita berbasis data posyandu oleh Kelurahan Bukit Harapan, Kecamatan Soreang, Kota Parepare.",
    images: ["/og-kartu-gizi-bukit-harapan.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: siteUrl,
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
