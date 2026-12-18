"use client";

import { useEffect, useRef, useState } from "react";
import { headerLinks, type PageId } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { linkHref, newTabProps, pageHref } from "@/lib/links";
import { Brand } from "./brand";
import { CloseIcon, MenuIcon } from "./icons";
import { LanguageMenu } from "./language-menu";

type HeaderProps = {
  locale: Locale;
  current?: PageId;
  brand: Dictionary["brand"];
  nav: Dictionary["nav"];
  labels: Dictionary["header"];
  children: React.ReactNode;
};

export function SiteHeader({ locale, current, brand, nav, labels, children }: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (current) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [current]);

  useEffect(() => {
    function dismiss(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setMenuOpen(false);
        header.current?.querySelector("details")?.removeAttribute("open");
      }
    }
    const breakpoint = window.matchMedia("(max-width: 80rem)");
    const reset = () => setMenuOpen(false);
    breakpoint.addEventListener("change", reset);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      breakpoint.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  return (
    <header
      ref={header}
      className={`site-header${current || scrolled ? " is-solid" : ""}${current ? " interior" : ""}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const languages = header.current?.querySelector("details[open]");
        if (languages) {
          languages.removeAttribute("open");
          languages.querySelector("summary")?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={(event) => {
        if (!(event.target instanceof Element)) return;
        if (!event.target.closest("details")) header.current?.querySelector("details")?.removeAttribute("open");
        if (!event.target.closest(".menu-toggle")) setMenuOpen(false);
      }}
    >
      <div className="wrap">
        <Brand brand={brand} href={current ? pageHref(undefined, locale) : "#top"} />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-controls="navigation"
          aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
        <nav id="navigation" className="site-nav" aria-label={labels.mainNav}>
          {headerLinks.map((link) => (
            <a
              key={link.id}
              href={linkHref(link, locale)}
              aria-current={current && link.page === current ? "page" : undefined}
              {...newTabProps(link)}
            >
              {nav[link.id]}
            </a>
          ))}
        </nav>
        {children}
        <LanguageMenu locale={locale} label={labels.language} page={current} />
      </div>
    </header>
  );
}
