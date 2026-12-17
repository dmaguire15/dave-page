import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button styling as a class string, so it can go on a link. Every "button" on
 * this site navigates somewhere, and a <button> inside an <a> is invalid HTML
 * and gives keyboard users two stops for one control.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400",
  {
    variants: {
      variant: {
        default: "bg-white text-slate-950 hover:bg-slate-200",
        outline:
          "border border-slate-600 text-slate-100 hover:border-slate-400 hover:bg-slate-800",
        live: "bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3",
        lg: "h-11 px-5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
