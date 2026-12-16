"use client";

import { useEffect, useState } from "react";
import { headerLinks, type SiteLink } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { telHref } from "@/lib/format";
import { Brand } from "./brand";
import { ArrowUpRightIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { LanguageMenu } from "./language-menu";

type SiteHeaderProps = {
  locale: Locale;
  brand: Dictionary["brand"];
  nav: Dictionary["nav"];
  labels: Dictionary["header"];
  /** The appointment helpline, or `null` while it has not been confirmed. */
  helpline: string | null;
};

/** A link that leads away from the site opens in a new tab. */
const externalProps = (link: SiteLink) => (link.external ? { target: "_blank", rel: "noopener" } : {});

const roundButton = "flex h-11 w-11 items-center justify-center rounded-full bg-mist text-ink sm:h-12 sm:w-12";

/*
 * The menu is a white pill that floats at the top of the page and stays in
 * view: the logo and name on the left, the menu and the helpline on the right.
 * On smaller screens the links move into a sheet that covers the page.
 */
export function SiteHeader({ locale, brand, nav, labels, helpline }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  /* The page behind the open menu stays still. */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* Until there is a number to call, the button leads to the appointments section. */
  const call = {
    href: helpline ? telHref(helpline) : "#appointments",
    label: helpline ?? labels.appointments,
  };

  return (
    <>
      {/* No height of its own, so that it floats over the page beneath it. */}
      <header className="sticky top-0 z-40 h-0">
        <div className="px-3 pt-5 min-[360px]:px-5 sm:px-7 sm:pt-7 lg:px-9 lg:pt-8">
          <div className="mx-auto flex h-[62px] max-w-[84rem] items-center justify-between gap-2 rounded-full bg-white/92 pr-2.5 pl-4 shadow-[0_20px_44px_-22px_rgba(41,27,19,0.5)] ring-1 ring-black/5 backdrop-blur-xl sm:h-[72px] sm:pr-3 sm:pl-6">
            <Brand brand={brand} />

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <nav aria-label={labels.mainNav} className="hidden items-center xl:flex">
                {headerLinks.map((link) => (
                  <a key={link.id} href={link.href} {...externalProps(link)} className="nav-link">
                    {nav[link.id]}
                    {link.external && <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-60" />}
                  </a>
                ))}
              </nav>
              <span aria-hidden className="mx-2 hidden h-6 w-px bg-rule xl:block" />
              <LanguageMenu locale={locale} label={labels.language} />
              <a
                href={call.href}
                className="ml-1 hidden h-12 items-center gap-2.5 rounded-full bg-umber px-5 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-umber-mid sm:flex"
              >
                <PhoneIcon className="h-[18px] w-[18px] text-sandal" />
                {call.label}
              </a>
              <button
                type="button"
                aria-label={labels.openMenu}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className={`${roundButton} sm:ml-1 xl:hidden`}
              >
                <MenuIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.menu}
          className="fixed inset-0 z-50 flex flex-col bg-paper xl:hidden"
        >
          <div className="flex shrink-0 items-center justify-between px-9 pt-6 pb-4 sm:px-13 sm:pt-9">
            <Brand brand={brand} />
            <button type="button" aria-label={labels.closeMenu} onClick={() => setMenuOpen(false)} className={roundButton}>
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label={labels.mainNav} className="flex flex-1 flex-col overflow-y-auto px-9 py-4 sm:px-13">
            {headerLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                {...externalProps(link)}
                className="flex items-center justify-between gap-6 border-b border-rule py-5 font-serif text-[1.625rem] leading-9 tracking-(--serif-tracking) text-ink"
              >
                {nav[link.id]}
                {link.external && <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-umber-mid" />}
              </a>
            ))}
            <a
              href={call.href}
              onClick={() => setMenuOpen(false)}
              className="mt-8 flex min-h-14 items-center justify-center gap-3 rounded-full bg-umber px-6 text-[16px] font-semibold text-white"
            >
              <PhoneIcon className="h-5 w-5 text-sandal" />
              {call.label}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
