import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NewsletterSignup } from "@/components/newsletter-signup";

describe("newsletter widgets", () => {
  it.each([
    ["general", "es", "Novedades de Rusty Roboz Labs", "b2ISVB", "207008691769050129"],
    ["flatland", "en", "Flatland updates", "nGy00b", "207008688759637945"],
  ] as const)("renders the %s form in %s with a hosted fallback", (newsletter, locale, heading, embed, share) => {
    const { container } = render(<NewsletterSignup newsletter={newsletter} locale={locale} />);
    expect(screen.getByRole("region", { name: heading })).toBeVisible();
    expect(container.querySelector(".ml-embedded")).toHaveAttribute("data-form", embed);
    expect(screen.getByRole("link")).toHaveAttribute("href", `https://preview.mailerlite.io/forms/2144562/${share}/share`);
  });
});
