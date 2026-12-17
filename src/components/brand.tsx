import type { Dictionary } from "@/i18n/dictionary";
import { withBasePath } from "@/lib/base-path";

/** The Sai Aashraya logo. It was drawn for a white ground. */
export function Logo({ alt = "", className }: { alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a small static file; nothing for next/image to do in a static export
  return <img src={withBasePath("/brand/logo.webp")} alt={alt} width={289} height={420} className={className} />;
}

/** The logo with the hospital's name beside it. It leads to the top of the page. */
export function Brand({ brand }: { brand: Dictionary["brand"] }) {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5 sm:shrink-0 sm:gap-3" aria-label={brand.homeLabel}>
      <Logo className="h-[42px] w-auto shrink-0 sm:h-[48px]" />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-serif text-[19px] leading-6 font-medium tracking-(--serif-tracking) text-ink sm:text-[21px]">
          {brand.name}
        </span>
        <span className="label truncate text-[calc(8.5px*var(--label-scale))] leading-[14px] tracking-[calc(var(--label-tracking)*1.4)] text-umber-mid sm:text-[calc(9.5px*var(--label-scale))]">
          {brand.descriptor}
        </span>
      </span>
    </a>
  );
}
