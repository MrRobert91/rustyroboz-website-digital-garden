import Script from "next/script";

type Newsletter = "general" | "flatland";
type Locale = "en" | "es";

// Public identifiers from MailerLite's published embed snippets, not API credentials.
const mailerLiteAccount = "2144562";
const forms = {
  general: { embed: "b2ISVB", share: "207008691769050129" },
  flatland: { embed: "nGy00b", share: "207008688759637945" },
} satisfies Record<Newsletter, { embed: string; share: string }>;

const messages = {
  es: {
    general: { title: "Novedades de Rusty Roboz Labs", description: "Recibe por correo los nuevos proyectos del estudio." },
    flatland: { title: "Novedades de Flatland", description: "Te aviso cuando haya una nueva demo, una actualización importante o novedades sobre el lanzamiento." },
    open: "Abrir el formulario de suscripción",
  },
  en: {
    general: { title: "News from Rusty Roboz Labs", description: "Get an email when I share a new project from the studio." },
    flatland: { title: "Flatland updates", description: "Get an email when there’s a new demo, a major update, or news about the release." },
    open: "Open the signup form",
  },
} satisfies Record<Locale, Record<Newsletter, { title: string; description: string }> & { open: string }>;

export function NewsletterSignup({ newsletter, locale }: { newsletter: Newsletter; locale: Locale }) {
  const { title, description } = messages[locale][newsletter];
  const { embed, share } = forms[newsletter];
  const headingId = `newsletter-${newsletter}`;

  return (
    <section aria-labelledby={headingId} className="mt-8 max-w-xl rounded-2xl border border-control-border bg-card p-4 sm:p-6">
      <h2 className="text-xl font-semibold text-foreground" id={headingId}>{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {/* MailerLite injects a duplicate h4 after hydration. The localized h2 above
          already names the section; keep the provider's form and success message. */}
      <div className="ml-embedded mt-3 min-w-0 [&_.ml-form-embedContent>h4]:hidden" data-form={embed} />
      <a className="text-link mt-2 inline-flex min-h-11 items-center text-sm" href={`https://preview.mailerlite.io/forms/${mailerLiteAccount}/${share}/share`}>
        {messages[locale].open}
      </a>
      <Script id="mailerlite-universal" strategy="afterInteractive">
        {`(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);};l=d.createElement(e);l.async=1;l.src=u;n=d.getElementsByTagName(e)[0];n.parentNode.insertBefore(l,n);})(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');ml('account','${mailerLiteAccount}');`}
      </Script>
    </section>
  );
}
