import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NewsletterSignup } from "@/components/newsletter-signup";

describe("newsletter widgets", () => {
  it.each([
    ["general", "Rusty Roboz Labs newsletter signup", "207008691769050129"],
    ["flatland", "Flatland updates signup", "207008688759637945"],
  ] as const)("renders the %s form inline without a separate link", (newsletter, title, id) => {
    render(<NewsletterSignup newsletter={newsletter} />);
    const section = screen.getByRole("region", { name: title });
    expect(section).toHaveAttribute("lang", "en");
    expect(within(section).getByTitle(title)).toHaveAttribute("src", `https://preview.mailerlite.io/forms/2144562/${id}/share`);
    expect(within(section).queryByRole("link")).not.toBeInTheDocument();
  });
});
