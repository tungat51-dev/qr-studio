"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

export type FrameStyle = {
  enabled: boolean;
  text: string;
  position: "top" | "bottom";
  bgColor: string;
  textColor: string;
};

export type QRStyle = {
  foreground: string;
  background: string;
  margin: number;
  size: number;
  errorCorrectionLevel: "L" | "M" | "Q" | "H";
};

type Props = {
  payload: string;
  style: QRStyle;
  frame: FrameStyle;
};

const SVG_NS = "http://www.w3.org/2000/svg";

export type QRPreviewHandle = {
  toPNG: () => Promise<Blob | null>;
  toSVG: () => string | null;
};

export default function QRPreview({ payload, style, frame }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [svgString, setSvgString] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    const draw = async () => {
      if (!canvasRef.current) return;
      if (!payload) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx && canvasRef.current) {
          canvasRef.current.width = style.size;
          canvasRef.current.height = style.size;
          ctx.fillStyle = style.background;
          ctx.fillRect(0, 0, style.size, style.size);
        }
        setSvgString("");
        setError(null);
        return;
      }

      try {
        const qrCanvas = document.createElement("canvas");
        await QRCode.toCanvas(qrCanvas, payload, {
          errorCorrectionLevel: style.errorCorrectionLevel,
          margin: style.margin,
          width: style.size,
          color: {
            dark: style.foreground,
            light: style.background,
          },
        });

        const out = canvasRef.current;
        if (!out || cancelled) return;
        const frameHeight = frame.enabled && frame.text.trim() ? Math.round(style.size * 0.16) : 0;
        out.width = style.size;
        out.height = style.size + frameHeight;
        const ctx = out.getContext("2d");
        if (!ctx) return;

        ctx.fillStyle = style.background;
        ctx.fillRect(0, 0, out.width, out.height);

        if (frame.enabled && frame.text.trim()) {
          if (frame.position === "top") {
            drawFrameBar(ctx, 0, 0, out.width, frameHeight, frame);
            ctx.drawImage(qrCanvas, 0, frameHeight, style.size, style.size);
          } else {
            ctx.drawImage(qrCanvas, 0, 0, style.size, style.size);
            drawFrameBar(ctx, 0, style.size, out.width, frameHeight, frame);
          }
        } else {
          ctx.drawImage(qrCanvas, 0, 0, style.size, style.size);
        }

        const svg = await QRCode.toString(payload, {
          type: "svg",
          errorCorrectionLevel: style.errorCorrectionLevel,
          margin: style.margin,
          color: {
            dark: style.foreground,
            light: style.background,
          },
        });
        if (!cancelled) {
          setSvgString(buildFramedSVG(svg, style, frame));
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "ไม่สามารถสร้าง QR ได้");
        }
      }
    };

    draw();
    return () => {
      cancelled = true;
    };
  }, [payload, style, frame]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-3xl bg-white p-4 sm:p-5 shadow-glow">
        <canvas
          ref={canvasRef}
          className="block max-w-full h-auto rounded-xl"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
      {error && (
        <p className="text-sm font-medium text-rose-600 bg-rose-50 px-4 py-2 rounded-xl">
          {error}
        </p>
      )}
      {!payload && (
        <p className="text-sm text-slate-500">กรอกข้อมูลด้านซ้ายเพื่อสร้าง QR</p>
      )}
      <ExportButtons canvasRef={canvasRef} svgString={svgString} disabled={!payload || !!error} />
    </div>
  );
}

function drawFrameBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  frame: FrameStyle
) {
  ctx.fillStyle = frame.bgColor;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = frame.textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const fontSize = Math.floor(h * 0.45);
  ctx.font = `700 ${fontSize}px "Inter", system-ui, sans-serif`;
  ctx.fillText(frame.text, x + w / 2, y + h / 2, w - 16);
}

function buildFramedSVG(qrSvg: string, style: QRStyle, frame: FrameStyle): string {
  const hasFrame = frame.enabled && frame.text.trim().length > 0;
  const frameHeight = hasFrame ? Math.round(style.size * 0.16) : 0;
  const totalHeight = style.size + frameHeight;

  const parser = new DOMParser();
  const doc = parser.parseFromString(qrSvg, "image/svg+xml");
  const innerSvg = doc.documentElement;
  const inner = Array.from(innerSvg.childNodes)
    .map((n) => (n as Element).outerHTML || n.textContent || "")
    .join("");

  const innerViewBox = innerSvg.getAttribute("viewBox") || `0 0 ${style.size} ${style.size}`;

  const yOffset = hasFrame && frame.position === "top" ? frameHeight : 0;
  const fontSize = Math.floor(frameHeight * 0.45);

  const frameRect = hasFrame
    ? `<rect x="0" y="${
        frame.position === "top" ? 0 : style.size
      }" width="${style.size}" height="${frameHeight}" fill="${escapeXml(frame.bgColor)}" />
        <text x="${style.size / 2}" y="${
        (frame.position === "top" ? 0 : style.size) + frameHeight / 2
      }" fill="${escapeXml(frame.textColor)}" font-family="Inter, system-ui, sans-serif" font-weight="700" font-size="${fontSize}" text-anchor="middle" dominant-baseline="central">${escapeXml(
          frame.text
        )}</text>`
    : "";

  return `<svg xmlns="${SVG_NS}" viewBox="0 0 ${style.size} ${totalHeight}" width="${style.size}" height="${totalHeight}">
  <rect width="100%" height="100%" fill="${escapeXml(style.background)}"/>
  ${frameRect}
  <svg x="0" y="${yOffset}" width="${style.size}" height="${style.size}" viewBox="${innerViewBox}">${inner}</svg>
</svg>`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function ExportButtons({
  canvasRef,
  svgString,
  disabled,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  svgString: string;
  disabled: boolean;
}) {
  const downloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      triggerDownload(blob, "qrcode.png");
    }, "image/png");
  };

  const downloadSVG = () => {
    if (!svgString) return;
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    triggerDownload(blob, "qrcode.svg");
  };

  return (
    <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
      <button
        type="button"
        onClick={downloadPNG}
        disabled={disabled}
        className="btn-primary bg-gradient-to-r from-brand-pink to-brand-purple"
      >
        ⬇ PNG
      </button>
      <button
        type="button"
        onClick={downloadSVG}
        disabled={disabled}
        className="btn-primary bg-gradient-to-r from-brand-blue to-brand-teal"
      >
        ⬇ SVG
      </button>
    </div>
  );
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
