import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./provider";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Shakana Jamal Moalin – Cloud & Platform Engineer",
  description:
    "Azure, Bicep and CI/CD. Landing zone readiness, WAF as code and Data Factory CI/CD.",
  icons: {
    icon: "/plant.svg",
    shortcut: "/plant.svg",
    apple: "/plant.svg",
  },
  openGraph: {
    title: "Shakana Jamal Moalin – Cloud & Platform Engineer",
    description:
      "Azure, Bicep and CI/CD. Landing zone readiness, WAF as code and Data Factory CI/CD.",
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
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
