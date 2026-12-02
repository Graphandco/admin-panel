"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
   "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 shrink-0 outline-none select-none",
   {
      variants: {
         variant: {
            default:
               "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
            outline:
               "border border-border bg-transparent text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground hover:border-primary/40",
            secondary:
               "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            destructive:
               "bg-destructive text-white shadow-sm hover:bg-destructive/90",
            link: "text-primary underline-offset-4 hover:underline",
         },
         size: {
            default:
               "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
            xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",
            sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
            lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
            icon: "size-8",
            "icon-xs":
               "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
            "icon-sm":
               "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
            "icon-lg": "size-9",
         },
      },
      defaultVariants: {
         variant: "default",
         size: "default",
      },
   },
);

function Button({
   className,
   variant = "default",
   size = "default",
   asChild,
   ...props
}) {
   return (
      <ButtonPrimitive
         data-slot="button"
         className={cn(buttonVariants({ variant, size, className }))}
         {...props}
      />
   );
}

/**
 * Variante animée (Watermelon `shimmer-button-base`) : balayage lumineux au survol.
 * Le balayage est coupé si prefers-reduced-motion (variantes motion-safe).
 */
function ShimmerButton({ className, children, ...props }) {
   return (
      <Button
         className={cn("group relative overflow-hidden", className)}
         {...props}
      >
         <span className="relative z-10 inline-flex items-center gap-2">
            {children}
         </span>
         <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full rtl:translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:translate-x-full rtl:motion-safe:group-hover:-translate-x-full"
         />
      </Button>
   );
}

export { Button, ShimmerButton, buttonVariants };
