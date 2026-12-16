type Newsletter = "general" | "flatland";

// Public identifiers, not credentials. The embedded form manages double opt-in.
const forms = {
  general: {
    title: "Rusty Roboz Labs newsletter signup",
    heading: "New projects, straight from my workbench",
    description: "Get an email when I release a new game, an AI tool, or a demo worth trying.",
    id: "207008691769050129",
  },
  flatland: {
    title: "Flatland updates signup",
    heading: "What if ‘up’ didn’t exist?",
    description: "Get new demos and launch news for Flatland, a game about a square discovering the third dimension.",
    id: "207008688759637945",
  },
} satisfies Record<Newsletter, { title: string; heading: string; description: string; id: string }>;

export function NewsletterSignup({ newsletter }: { newsletter: Newsletter }) {
  const { title, heading, description, id } = forms[newsletter];

  return (
    <section aria-label={title} lang="en" className="mt-8 w-full max-w-[400px]">
      <h2 className="text-xl font-semibold text-foreground">{heading}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {/* The hosted form contains only controls and feedback, not a second hook.
          An independent inline document loads on every navigation. */}
      <iframe
        title={title}
        src={`https://preview.mailerlite.io/forms/2144562/${id}/share`}
        className="mt-3 block h-[22rem] w-full border-0"
      />
    </section>
  );
}
