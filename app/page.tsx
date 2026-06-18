import QRStudio from "@/components/QRStudio";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 sm:mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-card">
            <span className="text-base">✨</span>
            Made with Next.js + qrcode.js
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-brand-pink via-brand-purple to-brand-blue bg-clip-text text-transparent">
              QR Studio
            </span>
          </h1>
          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-slate-700">
            สร้าง QR Code สีสันสดใส รองรับ URL, ข้อความ, WiFi และ vCard
            พร้อมกรอบข้อความและส่งออกเป็น PNG / SVG
          </p>
        </header>

        <QRStudio />

        <footer className="mt-10 text-center text-xs text-slate-600">
          <p>
            สร้างด้วย ❤️ ด้วย{" "}
            <a
              className="font-semibold text-brand-purple hover:underline"
              href="https://nextjs.org"
              target="_blank"
              rel="noreferrer"
            >
              Next.js
            </a>{" "}
            และ{" "}
            <a
              className="font-semibold text-brand-purple hover:underline"
              href="https://github.com/soldair/node-qrcode"
              target="_blank"
              rel="noreferrer"
            >
              qrcode.js
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
