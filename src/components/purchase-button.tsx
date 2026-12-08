import { ArrowUpRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { purchaseLinkProps } from "@/lib/combao";

export function PurchaseButton({
  children = "Quero meu Combão",
  variant = "purchase",
  className = "",
}: Pick<ButtonProps, "children" | "variant" | "className">) {
  return (
    <Button asChild variant={variant} className={`purchase-button ${className}`}>
      <a {...purchaseLinkProps} data-purchase>
        {children}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}
