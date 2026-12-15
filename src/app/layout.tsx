import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alidawood-portfolio.vercel.app"),
  alternates: { canonical: "/" },
  title: "Ali Dawood | Junior Software Developer",
  description:
    "Ali Ghassan Abdallah Dawoud — Computer Engineering graduate and Junior Software Developer focused on Node.js, Express.js, Python, REST APIs, and distributed systems.",
  applicationName: "Ali Dawood Portfolio",
  keywords: [
    "Ali Dawood",
    "Junior Software Developer",
    "Backend Developer",
    "Node.js",
    "Express.js",
    "Python",
    "FastAPI",
    "REST API",
    "PostgreSQL",
    "Microservices",
  ],
  authors: [{ name: "Ali Ghassan Abdallah Dawoud" }],
  creator: "Ali Ghassan Abdallah Dawoud",
  openGraph: {
    title: "Ali Dawood | Junior Software Developer",
    description:
      "Backend development, REST APIs, distributed systems, and selected software projects.",
    type: "website",
    locale: "en_US",
    siteName: "Ali Dawood Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Ali Dawood | Junior Software Developer",
    description:
      "Backend development, REST APIs, distributed systems, and selected software projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
