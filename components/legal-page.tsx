"use client";

import { useLanguage } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/contact";
import { legalContent, type LegalDocumentType } from "@/lib/legal-content";
import { SiteHeader } from "@/components/lp/site-header";
import { SiteFooter } from "@/components/lp/site-footer";

/** Privacy policy / terms / account deletion in the page's language, with the landing's header and footer. */
export function LegalPage({ documentType }: { documentType: LegalDocumentType }) {
  const { t, language, href } = useLanguage();
  const localeContent = legalContent[language];
  const document = localeContent[documentType];
  const subject = encodeURIComponent(localeContent.deletionSubject);

  return (
    <div className="legal-page">
      <SiteHeader />
      <main className="legal">
        <h1>{document.title}</h1>
        <p className="legal-meta">
          {document.lastUpdatedLabel}: <span className="ltr">{document.lastUpdated}</span>
        </p>
        <a className="link legal-back" href={href()}>
          {localeContent.backToHome}
        </a>
        <article className="legal-body">
          <section className="legal-block">
            <h2>{document.aboutTitle}</h2>
            <p>{document.aboutText}</p>
          </section>
          {document.sections.map((section, index) => (
            <section key={section.title} className="legal-block">
              <h2>{section.title}</h2>
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {documentType === "deletion" && index === 0 && (
                <div className="legal-contact">
                  <a className="btn btn-ink" href={`mailto:${CONTACT_EMAIL}?subject=${subject}`}>{t.lp.footer.email}</a>
                  <a className="btn btn-ink" href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${subject}`} target="_blank" rel="noopener noreferrer">
                    {t.lp.footer.whatsapp}
                  </a>
                </div>
              )}
              {section.link && (
                <p>
                  <a className="link" href={href(section.link.page)}>{section.link.label}</a>
                </p>
              )}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
