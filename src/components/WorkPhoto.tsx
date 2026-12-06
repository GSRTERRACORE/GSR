import { workImg } from "@/lib/img";

export function WorkPhoto({ id, alt, className = "", priority = false, sizes = "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" }: { id: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const p = workImg(id);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...p} sizes={sizes} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" className={`h-full w-full object-cover ${className}`} />
  );
}
