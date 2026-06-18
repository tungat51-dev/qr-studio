export type QRMode = "url" | "text" | "wifi" | "vcard";

export type WifiData = {
  ssid: string;
  password: string;
  encryption: "WPA" | "WEP" | "nopass";
  hidden: boolean;
};

export type VCardData = {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  phone: string;
  email: string;
  url: string;
  address: string;
};

const escapeWifi = (value: string) =>
  value.replace(/([\\;,":])/g, "\\$1");

export function buildWifiPayload(data: WifiData): string {
  const auth = data.encryption === "nopass" ? "nopass" : data.encryption;
  const parts = [
    `T:${auth}`,
    `S:${escapeWifi(data.ssid)}`,
  ];
  if (data.encryption !== "nopass") {
    parts.push(`P:${escapeWifi(data.password)}`);
  }
  if (data.hidden) parts.push("H:true");
  return `WIFI:${parts.join(";")};;`;
}

const escapeVCard = (value: string) =>
  value.replace(/([\\,;])/g, "\\$1").replace(/\n/g, "\\n");

export function buildVCardPayload(data: VCardData): string {
  const fullName = `${data.firstName} ${data.lastName}`.trim();
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(data.lastName)};${escapeVCard(data.firstName)};;;`,
    `FN:${escapeVCard(fullName)}`,
  ];
  if (data.organization) lines.push(`ORG:${escapeVCard(data.organization)}`);
  if (data.title) lines.push(`TITLE:${escapeVCard(data.title)}`);
  if (data.phone) lines.push(`TEL;TYPE=CELL:${escapeVCard(data.phone)}`);
  if (data.email) lines.push(`EMAIL:${escapeVCard(data.email)}`);
  if (data.url) lines.push(`URL:${escapeVCard(data.url)}`);
  if (data.address) lines.push(`ADR:;;${escapeVCard(data.address)};;;;`);
  lines.push("END:VCARD");
  return lines.join("\n");
}

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}
