import type { ReactNode } from "react";

/**
 * One button language for the whole site.
 *
 * `primary` is the solid gradient fill and is the only filled style.
 * `secondary` is the outline treatment used for the alternative action on the
 * dark background. `secondaryLight` is the same outline treatment tuned for
 * the white sections. Nothing else on the page invents a third look.
 */
export const BUTTON_VARIANTS = {
  primary: {
    background:
      "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
    color: "#FFFFFF",
    border: "2px solid transparent",
    boxShadow: "0 6px 18px rgba(181, 1, 167, 0.35)",
  },
  secondary: {
    background: "transparent",
    color: "#D7E2EA",
    border: "1px solid rgba(215, 226, 234, 0.45)",
    boxShadow: "none",
  },
  secondaryLight: {
    background: "transparent",
    color: "#0C0C0C",
    border: "1px solid rgba(12, 12, 12, 0.3)",
    boxShadow: "none",
  },
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

/**
 * Size steps. `lg` is the hero call to action, `md` the default in-page
 * action, `sm` the compact secondary action.
 */
const SIZES = {
  sm: "min-h-[44px] px-6 py-2.5 text-sm",
  md: "min-h-[48px] px-8 py-3.5 text-base",
  lg: "min-h-[56px] px-10 py-4 text-lg sm:px-12 sm:py-5 sm:text-xl",
} as const;

export type ButtonSize = keyof typeof SIZES;

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
) {
  const focusRing =
    variant === "secondaryLight"
      ? "focus-visible:outline-[#0C0C0C]"
      : "focus-visible:outline-[#D7E2EA]";

  return `inline-flex ${SIZES[size]} items-center justify-center gap-2 rounded-full font-medium normal-case tracking-wide transition-[transform,background-color,color] duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 ${focusRing} ${className}`;
}

function variantStyle(variant: ButtonVariant) {
  const style = BUTTON_VARIANTS[variant];

  return {
    background: style.background,
    color: style.color,
    border: style.border,
    boxShadow: style.boxShadow,
  };
}

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

type ContactButtonProps = ButtonBaseProps & {
  label?: string;
  href?: string;
  onClick?: () => void;
};

export function ContactButton({
  label = "Contact Me",
  href = "#contact",
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  children,
}: ContactButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={buttonClasses(variant, size, className)}
      style={variantStyle(variant)}
    >
      {children ?? label}
    </a>
  );
}

type ButtonProps = ButtonBaseProps & {
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button({
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonClasses(variant, size, className)}
      style={variantStyle(variant)}
    >
      {children}
    </button>
  );
}
