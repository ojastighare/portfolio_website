import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Ojas Tighare | Full Stack Developer",
  description:
    "Portfolio of Ojas Tighare - Full Stack Developer, AI Enthusiast and Data Analytics Learner.",
  keywords: [
    "Ojas Tighare",
    "Portfolio",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Python",
    "Data Analytics",
  ],
  authors: [{ name: "Ojas Tighare" }],
  creator: "Ojas Tighare",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Ojas Tighare Portfolio",
    description:
      "Full Stack Developer | AI Enthusiast | Data Analytics",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen relative overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}