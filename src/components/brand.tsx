import type { Dictionary } from "@/i18n/dictionary";
import { withBasePath } from "@/lib/base-path";

/** The logo with the hospital's name beside it. It leads home: `href` is the top of the home page. */
export function Brand({ brand, href }: { brand: Dictionary["brand"]; href: string }) {
  return (
    <a href={href} className="lockup" aria-label={brand.homeLabel}>
      {/* eslint-disable-next-line @next/next/no-img-element -- small transparent mark for the static export */}
      <img src={withBasePath("/brand/hands-heart.png")} width={382} height={384} alt="" />
      <span className="lockup-name">
        <b>{brand.name}</b>
        <span>{brand.descriptor}</span>
      </span>
    </a>
  );
}
