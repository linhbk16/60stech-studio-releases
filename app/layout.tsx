import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { SiteMotion } from "../components/site-motion";
import { site } from "../lib/site";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/baloo-2/vietnamese-700.css";
import "@fontsource/baloo-2/vietnamese-800.css";
import "@fontsource/baloo-2/latin-700.css";
import "@fontsource/baloo-2/latin-800.css";
import "./globals.css";

const description = "Gửi giáo án hoặc gõ tên bài, Dayo dựng bài giảng điện tử có tranh, trò chơi, linh vật biết nói, giáo án Word và xuất PowerPoint, MP4, SCORM.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: "/dayo-icon.svg" },
  title: { default: "Dayo · AI soạn bài giảng cho giáo viên Mầm non, Tiểu học", template: "%s | Dayo" },
  description,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.name,
    description,
    images: [{ url: "/media/slide-ocean-s01.webp", width: 1600, height: 900, alt: "Slide bìa bài Giải cứu đại dương làm bằng Dayo" }],
  },
};

export const viewport: Viewport = { themeColor: "#5b78f0" };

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
