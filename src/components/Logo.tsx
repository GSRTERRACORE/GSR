import { asset, company } from "@/content/company";

export function LogoMark({ className = "h-12 w-auto" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset("/images/brand/gsr-logo.png")} alt="GSR TerraCore Infra logo" width={640} height={490} className={className} />;
}

export function Wordmark({ light = true }: { light?: boolean }) {
  return (
    <span className="leading-none">
      <span className={`block whitespace-nowrap font-display text-xl font-bold tracking-tight ${light ? "text-ivory-50" : "text-forest-800"}`}>
        GSR <span className="text-gold-400">TerraCore</span> Infra
      </span>
      <span className={`mt-1 hidden text-[10px] font-medium uppercase tracking-[0.24em] sm:block ${light ? "text-ivory-200/70" : "text-ink-soft"}`}>
        {company.tagline.replace(/\.$/, "")}
      </span>
    </span>
  );
}
