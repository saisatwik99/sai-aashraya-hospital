import { footerLinks, mainSite, mainSiteLabel, phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { telHref } from "@/lib/format";
import { Accent } from "./accent";
import { Logo } from "./brand";
import { ArrowUpRightIcon } from "./icons";
import { container, panel } from "./styles";

const year = new Date().getFullYear();

/** The close of the page: the motto, where the hospital is, the helpline, and the page's links once more. */
export function SiteFooter({ t }: { t: Dictionary }) {
  const { footer, contact, common } = t;
  return (
    <footer id="contact" className={`${panel} my-3 bg-umber-deep text-white sm:my-4 lg:my-5`}>
      <div className={`${container} pt-16 sm:pt-24 lg:pt-28`}>
        <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="title-closing max-w-[40rem]">
            <Accent text={footer.motto} word={footer.mottoAccent} className="text-sandal" />
          </p>
          <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-white sm:h-36 sm:w-36">
            <Logo alt={t.brand.name} className="h-[76px] w-auto sm:h-[98px]" />
          </span>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/15 py-12 sm:mt-20 sm:grid-cols-3 sm:gap-8 sm:py-14">
          <div>
            <h2 className="eyebrow text-sandal">{contact.title}</h2>
            <address className="mt-5 text-[17px] leading-[29px] not-italic">
              {contact.name}
              <br />
              <span className="text-white/70">{contact.address}</span>
            </address>
          </div>

          <div>
            <h2 className="eyebrow text-sandal">{t.appointments.phoneLabel}</h2>
            {phones.helpline ? (
              <a
                href={telHref(phones.helpline)}
                className="mt-4 block font-serif text-[1.875rem] leading-10 tracking-[-0.01em] tabular-nums"
              >
                {phones.helpline}
              </a>
            ) : (
              <p className="mt-4 font-serif text-[1.625rem] leading-9 tracking-(--serif-tracking)">{common.toBeAnnounced}</p>
            )}
          </div>

          <nav aria-label={footer.navLabel}>
            <h2 className="eyebrow text-sandal">{footer.onThisPage}</h2>
            <ul className="mt-5 flex flex-col gap-2.5 text-[17px] leading-7">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                    className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
                  >
                    {t.nav[link.id]}
                    {link.external && <ArrowUpRightIcon className="h-4 w-4 text-sandal" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-[14px] leading-6 text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.note}</p>
          <p>
            © {year} {footer.copyright} ·{" "}
            <a href={mainSite} target="_blank" rel="noopener" className="text-white underline underline-offset-4">
              {mainSiteLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
