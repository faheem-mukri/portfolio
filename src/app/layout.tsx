import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import { MotionSystemProvider } from "@/components/motion/MotionSystemProvider";
import { PROFILE } from "@/content/profile";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s — ${PROFILE.name}`,
  },
  description:
    "Personal engineering portfolio of Faheem Mukri, a backend engineer and software developer in India building full-stack web systems, databases, and machine learning projects.",
  keywords: [
    "Faheem Mukri",
    "Backend Engineer",
    "Software Developer",
    "Node.js",
    "PostgreSQL",
    "Next.js",
    "System Design",
    "PyTorch",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Backend engineering, system architecture, database design, and practical software projects by Faheem Mukri.",
    siteName: PROFILE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Backend engineering, system architecture, database design, and practical software projects by Faheem Mukri.",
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
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased selection:bg-text-primary selection:text-bg-primary">
        <MotionSystemProvider>{children}</MotionSystemProvider>
      </body>
    </html>
  );
}
