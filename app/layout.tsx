import type { Metadata } from "next";
import "./globals.css";
import "./enhancements.css";

export const metadata: Metadata = {
  title: "Shardul Dhanokar | AI & Full Stack Developer",
  description: "Portfolio of Shardul Dhanokar - AI and full stack developer building thoughtful digital systems.",
  openGraph: { title: "Shardul Dhanokar | Portfolio", description: "AI & Full Stack Developer", type: "website" },
  twitter: { card: "summary_large_image", title: "Shardul Dhanokar | Portfolio", description: "AI & Full Stack Developer" },
  icons: {
    icon: "/image.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
