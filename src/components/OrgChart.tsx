import { Banknote, Building2, DraftingCompass, HardHat, Handshake, Settings, ShieldCheck, Users, UsersRound, type LucideIcon } from "lucide-react";
import { orgChart } from "@/content/company";

const icons: Record<string, LucideIcon> = {
  estate: Building2, construction: HardHat, sales: Handshake, hr: Users, engineer: DraftingCompass,
  finance: Banknote, supervisor: HardHat, workers: UsersRound, guard: ShieldCheck, operator: Settings,
};

const line = "bg-gold-600";

function Node({ label, icon, tone }: { label: string; icon: string; tone: "manager" | "team" }) {
  const I = icons[icon] ?? Users;
  const cls = tone === "manager" ? "border-gold-500 bg-forest-800 text-ivory-50" : "border-gold-700 bg-gradient-to-b from-gold-300 to-gold-500 text-forest-950";
  return (
    <li className={`relative before:absolute before:-top-6 before:left-1/2 before:h-6 before:w-0.5 before:-translate-x-1/2 before:bg-gold-600 before:content-[''] flex h-full flex-col items-center justify-center gap-2 rounded-md border-2 px-2 py-4 text-center text-sm font-semibold shadow-sm ${cls}`}>
      <I size={26} className={tone === "manager" ? "text-gold-400" : "text-forest-900"} aria-hidden />
      {label}
    </li>
  );
}

/** Responsive organisation chart transcribed from the original profile (profile-12). */
export function OrgChart() {
  return (
    <div className="mx-auto max-w-4xl text-center" role="group" aria-label="Organisation chart">
      <div className="mx-auto w-full max-w-xs rounded-md border-2 border-gold-700 bg-gradient-to-b from-gold-300 to-gold-500 px-4 py-4 text-forest-950 shadow">
        <p className="font-display text-lg font-bold">{orgChart.top.name}</p>
        <p className="text-sm font-semibold">{orgChart.top.role}</p>
      </div>
      <div aria-hidden className={`mx-auto h-8 w-0.5 ${line}`} />
      <div className="mx-auto w-full max-w-[16rem] rounded-md border-2 border-gold-500 bg-forest-900 px-4 py-3 font-display text-lg font-bold text-ivory-50 shadow">{orgChart.second}</div>
      <div aria-hidden className={`mx-auto h-8 w-0.5 ${line}`} />

      <div className="relative grid gap-10 md:grid-cols-2 md:gap-8 md:pt-8">
        <div aria-hidden className={`absolute left-1/4 right-1/4 top-0 hidden h-0.5 md:block ${line}`} />
        {orgChart.branches.map((b, bi) => {
          const B = icons[b.icon] ?? Building2;
          return (
            <section key={b.name} aria-label={b.name} className={`relative before:absolute before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-gold-600 before:content-[''] md:before:-top-8 md:before:h-8 ${bi === 0 ? "before:hidden md:before:block" : "before:-top-10 before:h-10"}`}>
              <div className="mx-auto w-full max-w-[16rem] rounded-md border-2 border-gold-500 bg-forest-700 px-4 py-4 text-ivory-50 shadow">
                <B size={32} className="mx-auto text-gold-400" aria-hidden />
                <h3 className="mt-2 font-display text-lg font-bold text-gold-300">{b.name}</h3>
              </div>
              <div aria-hidden className={`mx-auto h-6 w-0.5 ${line}`} />
              <ul className="relative grid grid-cols-2 gap-3 pt-6">
                <li role="presentation" aria-hidden className={`absolute left-1/4 right-1/4 top-0 h-0.5 list-none ${line}`} />
                {b.managers.map((m) => <Node key={m.label} label={m.label} icon={m.icon} tone="manager" />)}
              </ul>
              <div aria-hidden className={`mx-auto h-6 w-0.5 ${line}`} />
              <ul className="relative grid grid-cols-2 gap-3 pt-6">
                <li role="presentation" aria-hidden className={`absolute left-1/4 right-1/4 top-0 h-0.5 list-none ${line}`} />
                {b.teams.map((t) => <Node key={t.label} label={t.label} icon={t.icon} tone="team" />)}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
