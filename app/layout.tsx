import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { SiteMotion } from "../components/site-motion";
import { site } from "../lib/site";
import "@fontsource-variable/inter";
import "./globals.css";

const description = "Nạp giáo án vào DayO và yêu cầu AI dựng slide PowerPoint hoặc video bài giảng có lồng tiếng.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: "/dayo-brand.png" },
  title: { default: "DayO · Nạp giáo án, AI dựng bài giảng", template: "%s | DayO" },
  description,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.name,
    images: [{ url: "/classroom.jpg", width: 1448, height: 1086, alt: "Ảnh minh họa lớp học" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <a className="skip-link" href="#main-content">Đến nội dung chính</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteMotion />
      </body>
    </html>
  );
}
