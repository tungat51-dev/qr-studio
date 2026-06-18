"use client";

import { FrameStyle, QRStyle } from "./QRPreview";

type Props = {
  style: QRStyle;
  onStyleChange: (s: QRStyle) => void;
  frame: FrameStyle;
  onFrameChange: (f: FrameStyle) => void;
};

const PALETTES: { name: string; fg: string; bg: string }[] = [
  { name: "Berry", fg: "#7c2d8b", bg: "#fde9ff" },
  { name: "Ocean", fg: "#0b4f9e", bg: "#dff5ff" },
  { name: "Mint", fg: "#0d5c4f", bg: "#defff5" },
  { name: "Sunset", fg: "#9a2a00", bg: "#fff1d6" },
  { name: "Mono", fg: "#000000", bg: "#ffffff" },
  { name: "Neon", fg: "#9b5cff", bg: "#0d1117" },
];

export default function StylePanel({
  style,
  onStyleChange,
  frame,
  onFrameChange,
}: Props) {
  return (
    <div className="space-y-5">
      <div>
        <p className="label-base mb-2">พาเลตต์ด่วน</p>
        <div className="flex flex-wrap gap-2">
          {PALETTES.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() =>
                onStyleChange({ ...style, foreground: p.fg, background: p.bg })
              }
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 pl-1 pr-3 py-1 hover:bg-white transition"
              title={p.name}
            >
              <span
                className="w-7 h-7 rounded-full border-2 border-white shadow-card"
                style={{
                  background: `linear-gradient(135deg, ${p.fg} 50%, ${p.bg} 50%)`,
                }}
              />
              <span className="text-xs font-semibold text-slate-700">
                {p.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <label className="label-base" htmlFor="fg-color">
            สี QR (Foreground)
          </label>
          <input
            id="fg-color"
            type="color"
            value={style.foreground}
            onChange={(e) =>
              onStyleChange({ ...style, foreground: e.target.value })
            }
          />
        </div>
        <div className="space-y-2">
          <label className="label-base" htmlFor="bg-color">
            สีพื้นหลัง (Background)
          </label>
          <input
            id="bg-color"
            type="color"
            value={style.background}
            onChange={(e) =>
              onStyleChange({ ...style, background: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="label-base flex items-center justify-between">
            ขนาด <span className="text-slate-500 font-normal">{style.size}px</span>
          </label>
          <input
            type="range"
            min={160}
            max={512}
            step={8}
            value={style.size}
            onChange={(e) =>
              onStyleChange({ ...style, size: Number(e.target.value) })
            }
          />
        </div>
        <div className="space-y-2">
          <label className="label-base flex items-center justify-between">
            ระยะขอบ <span className="text-slate-500 font-normal">{style.margin}</span>
          </label>
          <input
            type="range"
            min={0}
            max={8}
            step={1}
            value={style.margin}
            onChange={(e) =>
              onStyleChange({ ...style, margin: Number(e.target.value) })
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="label-base">ระดับการแก้ไขข้อผิดพลาด</label>
        <div className="flex flex-wrap gap-2">
          {(["L", "M", "Q", "H"] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() =>
                onStyleChange({ ...style, errorCorrectionLevel: lv })
              }
              className={`pill-tab ${
                style.errorCorrectionLevel === lv
                  ? "pill-tab-active"
                  : "pill-tab-idle"
              }`}
            >
              {lv}{" "}
              <span className="text-xs opacity-80">
                {lv === "L" && "7%"}
                {lv === "M" && "15%"}
                {lv === "Q" && "25%"}
                {lv === "H" && "30%"}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 space-y-3">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="label-base">กรอบข้อความรอบ QR</span>
          <span className="relative inline-flex h-6 w-11 items-center">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={frame.enabled}
              onChange={(e) =>
                onFrameChange({ ...frame, enabled: e.target.checked })
              }
            />
            <span className="absolute inset-0 rounded-full bg-slate-300 peer-checked:bg-gradient-to-r peer-checked:from-brand-pink peer-checked:to-brand-purple transition" />
            <span className="absolute left-1 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-5" />
          </span>
        </label>

        <input
          className="input-base"
          type="text"
          placeholder="เช่น SCAN ME"
          value={frame.text}
          onChange={(e) => onFrameChange({ ...frame, text: e.target.value })}
          disabled={!frame.enabled}
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600">
              ตำแหน่ง
            </label>
            <select
              className="input-base !py-2"
              value={frame.position}
              onChange={(e) =>
                onFrameChange({
                  ...frame,
                  position: e.target.value as FrameStyle["position"],
                })
              }
              disabled={!frame.enabled}
            >
              <option value="bottom">ด้านล่าง</option>
              <option value="top">ด้านบน</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">
                สีกรอบ
              </label>
              <input
                type="color"
                value={frame.bgColor}
                onChange={(e) =>
                  onFrameChange({ ...frame, bgColor: e.target.value })
                }
                disabled={!frame.enabled}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">
                สีตัวอักษร
              </label>
              <input
                type="color"
                value={frame.textColor}
                onChange={(e) =>
                  onFrameChange({ ...frame, textColor: e.target.value })
                }
                disabled={!frame.enabled}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
