type Newsletter = "general" | "flatland";
type Locale = "en" | "es";

// Public MailerLite forms; the signup copy and opt-in settings live in MailerLite.
const forms = {
  general: { title: "Rusty Roboz Labs newsletter signup", id: "207008691769050129" },
  flatland: { title: "Flatland updates signup", id: "207008688759637945" },
} satisfies Record<Newsletter, { title: string; id: string }>;

export function NewsletterSignup({ newsletter }: { newsletter: Newsletter; locale: Locale }) {
  const { title, id } = forms[newsletter];

  return (
    <section aria-label={title} lang="en" className="mt-8 w-full max-w-[400px]">
      {/* An independent inline document loads on every navigation. The universal
          MailerLite script only scans for form placeholders on initial load. */}
      <iframe
        title={title}
        src={`https://preview.mailerlite.io/forms/2144562/${id}/share`}
        className="block h-[28rem] w-full border-0"
      />
    </section>
  );
}
