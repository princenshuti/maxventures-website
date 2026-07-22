import {
  AirVent,
  BatteryCharging,
  Bot,
  CalendarClock,
  Cctv,
  CloudUpload,
  Container,
  FileCheck,
  Headset,
  MonitorSpeaker,
  Network,
  ScanFace,
  ShieldCheck,
  ShoppingCart,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  AirVent,
  BatteryCharging,
  Bot,
  CalendarClock,
  Cctv,
  CloudUpload,
  Container,
  FileCheck,
  Headset,
  MonitorSpeaker,
  Network,
  ScanFace,
  ShieldCheck,
  ShoppingCart,
  Wrench,
};

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}
