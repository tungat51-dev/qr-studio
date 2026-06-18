# QR Studio – QR Code Generator

แอป QR Code Generator ที่สร้างด้วย **Next.js 14 (App Router) + TypeScript + Tailwind CSS + qrcode.js**
ดีไซน์สีสันสดใส รองรับการใช้งานบนทั้ง Desktop, Tablet, และ Smartphone

## ✨ Features

- 🔗 รองรับข้อมูล 4 ประเภท: **URL**, **Text**, **WiFi**, **vCard**
- 🎨 เปลี่ยน **สี Foreground / Background** ได้อิสระ + พาเลตต์สำเร็จรูป
- 🖼️ ใส่ **กรอบข้อความ (Frame Text)** รอบ QR (ด้านบน/ล่าง พร้อมเลือกสี)
- 📐 ปรับ **ขนาด**, **ระยะขอบ (margin)**, และ **ระดับ Error Correction (L/M/Q/H)**
- 📤 ส่งออกเป็น **PNG** หรือ **SVG** (รวมกรอบข้อความ)
- 📱 Responsive แท้: layout ปรับตามหน้าจอ มือถือ → แท็บเล็ต → เดสก์ท็อป

## 🚀 เริ่มใช้งาน

```bash
# ติดตั้ง dependencies
npm install

# รัน dev server
npm run dev

# build production
npm run build
npm run start
```

จากนั้นเปิดเบราว์เซอร์ที่ http://localhost:3000 (หรือ 3001 ถ้า 3000 ถูกใช้อยู่)

## 🗂️ โครงสร้างโปรเจกต์

```
app/
  layout.tsx        # Root layout + font + meta
  page.tsx          # หน้าแรก
  globals.css       # Tailwind + custom styles
components/
  QRStudio.tsx      # คอนเทนเนอร์หลัก (จัด state)
  InputPanel.tsx    # ฟอร์มกรอกข้อมูล (URL/Text/WiFi/vCard)
  StylePanel.tsx    # ปรับสี ขนาด กรอบข้อความ
  QRPreview.tsx     # render QR + ปุ่ม export PNG/SVG
lib/
  qrFormatters.ts   # ฟอร์แมตข้อมูล WiFi/vCard/URL
```

## 🧩 รูปแบบข้อมูลที่รองรับ

| ประเภท | ตัวอย่าง payload |
|--------|------------------|
| URL    | `https://example.com` |
| Text   | ข้อความอิสระ |
| WiFi   | `WIFI:T:WPA;S:MyWiFi;P:password;;` |
| vCard  | vCard 3.0 (BEGIN:VCARD ... END:VCARD) |

## 📦 Dependencies หลัก

- [next](https://nextjs.org/) `14.2.5`
- [react](https://react.dev/) `18.3`
- [qrcode](https://github.com/soldair/node-qrcode) `1.5.4`
- [tailwindcss](https://tailwindcss.com/) `3.4`
