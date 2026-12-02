import * as React from "react";

import {
   Card as CardBase,
   CardHeader as CardHeaderBase,
   CardTitle as CardTitleBase,
   CardDescription as CardDescriptionBase,
   CardAction as CardActionBase,
   CardContent as CardContentBase,
   CardFooter as CardFooterBase,
} from "@/components/watermelon/card";
import { cn } from "@/lib/utils";

// Variante Watermelon live (`components/watermelon/card`) + surcouche de densité
// compacte du panel : `data-slot="card*"` et API `size` conservés telles quelles
// pour les ~90 composants métier (les classes passées ici priment sur celles de
// la variante watermelon via tailwind-merge).

function Card({ className, size = "default", ...props }) {
   return (
      <CardBase
         data-size={size}
         className={cn(
            "gap-2 md:gap-4 overflow-hidden rounded-xl p-2 md:p-4 text-sm border-white/5 shadow-sm has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl group/card",
            className,
         )}
         {...props}
      />
   );
}

function CardHeader({ className, ...props }) {
   return (
      <CardHeaderBase
         className={cn(
            "gap-1 rounded-t-xl px-0 group-data-[size=sm]/card:px-3 [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3 group/card-header @container/card-header grid auto-rows-min items-start has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
            className,
         )}
         {...props}
      />
   );
}

function CardTitle({ className, ...props }) {
   return (
      <CardTitleBase
         className={cn(
            "text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
            className,
         )}
         {...props}
      />
   );
}

function CardDescription({ className, ...props }) {
   return (
      <CardDescriptionBase
         className={cn("text-muted-foreground text-sm", className)}
         {...props}
      />
   );
}

function CardAction({ className, ...props }) {
   return (
      <CardActionBase
         className={cn(
            "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
            className,
         )}
         {...props}
      />
   );
}

function CardContent({ className, ...props }) {
   return (
      <CardContentBase
         className={cn("px-0 group-data-[size=sm]/card:px-3", className)}
         {...props}
      />
   );
}

function CardFooter({ className, ...props }) {
   return (
      <CardFooterBase
         className={cn(
            "bg-muted/50 rounded-b-xl border-t py-4 px-0 [.border-t]:pt-4 group-data-[size=sm]/card:py-3 flex items-center",
            className,
         )}
         {...props}
      />
   );
}

export {
   Card,
   CardHeader,
   CardFooter,
   CardTitle,
   CardAction,
   CardDescription,
   CardContent,
};
