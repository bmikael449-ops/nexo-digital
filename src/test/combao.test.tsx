import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PurchaseButton } from "@/components/purchase-button";
import { purchaseLinkProps } from "@/lib/combao";

describe("Affiliate checkout rules", () => {
  it("always uses the exact official affiliate checkout", () => {
    render(<PurchaseButton />);
    expect(screen.getByRole("link").getAttribute("href")).toBe(
      "https://pay.kiwify.com.br/8nM2K24?afid=wXHhmb0p",
    );
  });
  it("opens purchases in a safe new tab", () => {
    expect(purchaseLinkProps.target).toBe("_blank");
    expect(purchaseLinkProps.rel.split(" ")).toContain("noopener");
  });
});
