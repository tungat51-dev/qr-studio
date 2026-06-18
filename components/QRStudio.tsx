"use client";

import { useMemo, useState } from "react";
import {
  QRMode,
  VCardData,
  WifiData,
  buildVCardPayload,
  buildWifiPayload,
  normalizeUrl,
} from "@/lib/qrFormatters";
import InputPanel from "./InputPanel";
import StylePanel from "./StylePanel";
import QRPreview, { FrameStyle, QRStyle } from "./QRPreview";

export default function QRStudio() {
  const [mode, setMode] = useState<QRMode>("url");
  const [urlValue, setUrlValue] = useState("https://nextjs.org");
  const [textValue, setTextValue] = useState("Hello, QR World! 🎉");
  const [wifi, setWifi] = useState<WifiData>({
    ssid: "MyWiFi",
    password: "password123",
    encryption: "WPA",
    hidden: false,
  });
  const [vcard, setVcard] = useState<VCardData>({
    firstName: "สมชาย",
    lastName: "ใจดี",
    organization: "Acme Co.",
    title: "Developer",
    phone: "+66 81 234 5678",
    email: "somchai@example.com",
    url: "https://example.com",
    address: "Bangkok, Thailand",
  });

  const [style, setStyle] = useState<QRStyle>({
    foreground: "#7c2d8b",
    background: "#fde9ff",
    margin: 2,
    size: 320,
    errorCorrectionLevel: "M",
  });

  const [frame, setFrame] = useState<FrameStyle>({
    enabled: true,
    text: "SCAN ME",
    position: "bottom",
    bgColor: "#9b5cff",
    textColor: "#ffffff",
  });

  const payload = useMemo(() => {
    switch (mode) {
      case "url":
        return normalizeUrl(urlValue);
      case "text":
        return textValue;
      case "wifi":
        return wifi.ssid ? buildWifiPayload(wifi) : "";
      case "vcard":
        return vcard.firstName || vcard.lastName
          ? buildVCardPayload(vcard)
          : "";
    }
  }, [mode, urlValue, textValue, wifi, vcard]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] xl:grid-cols-[1fr_1fr]">
      <div className="glass-card p-5 sm:p-7 space-y-6 order-2 lg:order-1">
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3">
            <span className="bg-gradient-to-r from-brand-pink to-brand-purple bg-clip-text text-transparent">
              1.
            </span>{" "}
            กรอกข้อมูล
          </h2>
          <InputPanel
            mode={mode}
            onModeChange={setMode}
            urlValue={urlValue}
            onUrlChange={setUrlValue}
            textValue={textValue}
            onTextChange={setTextValue}
            wifi={wifi}
            onWifiChange={setWifi}
            vcard={vcard}
            onVCardChange={setVcard}
          />
        </section>

        <hr className="border-slate-200/70" />

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3">
            <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">
              2.
            </span>{" "}
            ปรับแต่งสไตล์
          </h2>
          <StylePanel
            style={style}
            onStyleChange={setStyle}
            frame={frame}
            onFrameChange={setFrame}
          />
        </section>
      </div>

      <div className="glass-card p-5 sm:p-7 order-1 lg:order-2 lg:sticky lg:top-6 self-start">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          <span className="bg-gradient-to-r from-brand-orange to-brand-pink bg-clip-text text-transparent">
            3.
          </span>{" "}
          ตัวอย่าง & ดาวน์โหลด
        </h2>
        <QRPreview payload={payload} style={style} frame={frame} />
      </div>
    </div>
  );
}
