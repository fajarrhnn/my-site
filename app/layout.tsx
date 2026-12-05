import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://fajarrhn.my.id"),
  title: {
    default: "Fajar Raihan — Developer Portfolio",
    template: "%s — Fajar Raihan",
  },
  description:
    "Personal portfolio of Fajar Raihan, an aspiring software developer with foundations in hardware, networking, and manufacturing operations.",
  openGraph: {
    title: "Fajar Raihan — Developer Portfolio",
    description: "Building useful software with a hands-on understanding of technology.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
