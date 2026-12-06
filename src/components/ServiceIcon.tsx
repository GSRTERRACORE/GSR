import { Building2, HardHat, Handshake, ShieldCheck, TreePine, Users, type LucideIcon } from "lucide-react";
const icons: Record<string, LucideIcon> = { construction: HardHat, manpower: Users, security: ShieldCheck, "real-estate": Building2, logging: TreePine, liaisoning: Handshake };
export function ServiceIcon({ id, size = 28, className }: { id: string; size?: number; className?: string }) {
  const I = icons[id] ?? HardHat;
  return <I size={size} className={className} aria-hidden />;
}
