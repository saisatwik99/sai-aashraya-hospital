import { footerLinks, mainSite, mainSiteLabel, type PageId, phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { languageNames, locales, type Locale } from "@/i18n/locales";
import { telHref } from "@/lib/format";
import { linkHref, newTabProps, pageHref } from "@/lib/links";
import { Kolam } from "./icons";

type FooterProps = { locale: Locale; t: Dictionary; current?: PageId };

export function SiteFooter({ locale, t, current }: FooterProps) {
  const { footer, contact } = t;
  return (
    <footer id="contact" className="site-footer on-espresso">
      <div className="wrap">
        <Kolam />
        <p className="display-xl">{footer.motto}</p>
        <div className="footer-grid">
          <div>
            <h2 className="label">{contact.title}</h2>
            <p>
              {contact.name}
              <br />
              <span className="text-white/75">{contact.address}</span>
            </p>
          </div>
          <div>
            <h2 className="label">{t.appointments.phoneLabel}</h2>
            <p className="display-s">
              {phones.helpline ? (
                <a href={telHref(phones.helpline)}>{phones.helpline}</a>
              ) : t.common.toBeAnnounced}
            </p>
          </div>
          <nav aria-label={footer.navLabel}>
            <h2 className="label">{t.header.menu}</h2>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a href={linkHref(link, locale)} {...newTabProps(link)}>{t.nav[link.id]}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.header.language}>
            <h2 className="label">{t.header.language}</h2>
            <ul>
              {locales.map((code) => (
                <li key={code}>
                  <a href={pageHref(current, code)} hrefLang={code} lang={code}>{languageNames[code]}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-note small">
          <p>{footer.note}</p>
          <p>© {new Date().getFullYear()} {footer.copyright} · <a href={mainSite}>{mainSiteLabel}</a></p>
        </div>
      </div>
    </footer>
  );
}
