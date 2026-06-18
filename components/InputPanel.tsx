"use client";

import { QRMode, VCardData, WifiData } from "@/lib/qrFormatters";

type Props = {
  mode: QRMode;
  onModeChange: (mode: QRMode) => void;
  urlValue: string;
  onUrlChange: (v: string) => void;
  textValue: string;
  onTextChange: (v: string) => void;
  wifi: WifiData;
  onWifiChange: (w: WifiData) => void;
  vcard: VCardData;
  onVCardChange: (v: VCardData) => void;
};

const MODES: { id: QRMode; label: string; icon: string }[] = [
  { id: "url", label: "URL", icon: "🔗" },
  { id: "text", label: "Text", icon: "📝" },
  { id: "wifi", label: "WiFi", icon: "📶" },
  { id: "vcard", label: "vCard", icon: "👤" },
];

export default function InputPanel({
  mode,
  onModeChange,
  urlValue,
  onUrlChange,
  textValue,
  onTextChange,
  wifi,
  onWifiChange,
  vcard,
  onVCardChange,
}: Props) {
  return (
    <div className="space-y-5">
      <div>
        <p className="label-base mb-2">ประเภทข้อมูล</p>
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              className={`pill-tab ${
                mode === m.id ? "pill-tab-active" : "pill-tab-idle"
              }`}
            >
              <span className="mr-1">{m.icon}</span>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "url" && (
        <div className="space-y-2">
          <label className="label-base" htmlFor="url-input">
            ลิงก์ (URL)
          </label>
          <input
            id="url-input"
            className="input-base"
            type="url"
            placeholder="example.com หรือ https://example.com"
            value={urlValue}
            onChange={(e) => onUrlChange(e.target.value)}
          />
          <p className="text-xs text-slate-500">
            หากไม่ใส่ https:// ระบบจะเติมให้อัตโนมัติ
          </p>
        </div>
      )}

      {mode === "text" && (
        <div className="space-y-2">
          <label className="label-base" htmlFor="text-input">
            ข้อความ
          </label>
          <textarea
            id="text-input"
            className="input-base min-h-[140px] resize-y"
            placeholder="พิมพ์ข้อความที่ต้องการสร้าง QR Code..."
            value={textValue}
            onChange={(e) => onTextChange(e.target.value)}
          />
        </div>
      )}

      {mode === "wifi" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2 space-y-2">
            <label className="label-base">ชื่อ WiFi (SSID)</label>
            <input
              className="input-base"
              value={wifi.ssid}
              onChange={(e) => onWifiChange({ ...wifi, ssid: e.target.value })}
              placeholder="My-WiFi"
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">รหัสผ่าน</label>
            <input
              className="input-base"
              type="text"
              value={wifi.password}
              onChange={(e) =>
                onWifiChange({ ...wifi, password: e.target.value })
              }
              placeholder="••••••••"
              disabled={wifi.encryption === "nopass"}
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">การเข้ารหัส</label>
            <select
              className="input-base"
              value={wifi.encryption}
              onChange={(e) =>
                onWifiChange({
                  ...wifi,
                  encryption: e.target.value as WifiData["encryption"],
                })
              }
            >
              <option value="WPA">WPA / WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">ไม่มีรหัสผ่าน</option>
            </select>
          </div>
          <label className="sm:col-span-2 flex items-center gap-2 text-sm font-medium text-slate-700 select-none">
            <input
              type="checkbox"
              checked={wifi.hidden}
              onChange={(e) =>
                onWifiChange({ ...wifi, hidden: e.target.checked })
              }
              className="w-5 h-5 accent-brand-purple"
            />
            เครือข่ายซ่อน (Hidden SSID)
          </label>
        </div>
      )}

      {mode === "vcard" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="label-base">ชื่อ</label>
            <input
              className="input-base"
              value={vcard.firstName}
              onChange={(e) =>
                onVCardChange({ ...vcard, firstName: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">นามสกุล</label>
            <input
              className="input-base"
              value={vcard.lastName}
              onChange={(e) =>
                onVCardChange({ ...vcard, lastName: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">บริษัท / หน่วยงาน</label>
            <input
              className="input-base"
              value={vcard.organization}
              onChange={(e) =>
                onVCardChange({ ...vcard, organization: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">ตำแหน่ง</label>
            <input
              className="input-base"
              value={vcard.title}
              onChange={(e) =>
                onVCardChange({ ...vcard, title: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">เบอร์โทร</label>
            <input
              className="input-base"
              type="tel"
              value={vcard.phone}
              onChange={(e) =>
                onVCardChange({ ...vcard, phone: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <label className="label-base">อีเมล</label>
            <input
              className="input-base"
              type="email"
              value={vcard.email}
              onChange={(e) =>
                onVCardChange({ ...vcard, email: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2 space-y-2">
            <label className="label-base">เว็บไซต์</label>
            <input
              className="input-base"
              type="url"
              value={vcard.url}
              onChange={(e) =>
                onVCardChange({ ...vcard, url: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2 space-y-2">
            <label className="label-base">ที่อยู่</label>
            <input
              className="input-base"
              value={vcard.address}
              onChange={(e) =>
                onVCardChange({ ...vcard, address: e.target.value })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
