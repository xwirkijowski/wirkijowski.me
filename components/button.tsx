import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 border uppercase cursor-pointer select-none transition-colors duration-50",
    "not-disabled:not-aria-disabled:active:translate-y-px",
    "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        solid: "bg-background hover:not-disabled:not-aria-disabled:bg-foreground hover:not-disabled:not-aria-disabled:text-background hover:not-disabled:not-aria-disabled:border-foreground",
        ghost: "border-transparent text-foreground/50 hover:not-disabled:not-aria-disabled:text-foreground hover:not-disabled:not-aria-disabled:border-border",
      },
      size: {
        xxs: "px-1 text-xs",
        xs: "p-1 text-xs",
        sm: "px-2 py-1 text-sm",
        md: "p-2",
        lg: "p-4",
        "xxs-icon": "size-5 p-0 text-xs",
        "xs-icon": "size-7 p-0 text-xs",
        "sm-icon": "size-8 p-0 text-sm",
        "md-icon": "size-10 p-0",
        "lg-icon": "size-14 p-0",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type SfxProps = {
  sfx?: boolean;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariantProps & SfxProps;

export function Button({ variant, size, sfx = true, className, type = "button", ...props }: ButtonProps) {
  return <button data-sfx={sfx || undefined} {...props} type={type} className={buttonVariants({ variant, size, className })} />;
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & ButtonVariantProps & SfxProps;

export function ButtonLink({ variant, size, sfx = true, className, ...props }: ButtonLinkProps) {
  return <a data-sfx={sfx || undefined} {...props} className={buttonVariants({ variant, size, className })} />;
}
