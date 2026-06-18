import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QR Studio – สร้าง QR Code สีสันสดใส",
  description:
    "สร้าง QR Code สำหรับ URL, ข้อความ, WiFi และ vCard เปลี่ยนสี ใส่กรอบข้อความ และดาวน์โหลดเป็น PNG หรือ SVG",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9b5cff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-rainbow-mesh bg-slate-50">
        {children}
      </body>
    </html>
  );
}
