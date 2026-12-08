import sizes from "@/imgsizes.json";
import { asset } from "@/content/company";

const dims = sizes as unknown as Record<string, [number, number]>;

/** Props for a pre-optimised work photo (public/images/work/<id>.webp + -sm.webp). */
export function workImg(id: string) {
  const [w, h] = dims[id] ?? [800, 530];
  return {
    src: asset(`/images/work/${id}.webp`),
    // Small source photos (<= 480px wide) have no -sm variant.
    ...(w > 480 ? { srcSet: `${asset(`/images/work/${id}-sm.webp`)} 480w, ${asset(`/images/work/${id}.webp`)} ${w}w` } : {}),
    width: w,
    height: h,
  };
}
