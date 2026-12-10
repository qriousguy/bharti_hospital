import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharti Hospital | Endocrinology & Women's Health Care",
  description:
    "Established by Dr. Sanjay Kalra and Dr. Bharti Kalra. Pioneers in evidence-based medicine, endocrinology, gynaecology, gestational diabetes care, and patient education in Karnal, Haryana.",
  keywords: [
    "Bharti Hospital",
    "Dr. Sanjay Kalra",
    "Dr. Bharti Kalra",
    "Endocrinologist Karnal",
    "Gynaecologist Karnal",
    "Gestational Diabetes",
    "PCOS",
    "Hormone Health",
    "Thyroid",
  ],
  authors: [{ name: "Bharti Hospital" }],
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
