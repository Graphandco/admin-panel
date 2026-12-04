import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"
import { FloatingInput } from "@/components/watermelon/floating-input"

// Types où un label flottant n'a pas de sens (cases, fichiers, curseurs…).
const NON_FLOATING_TYPES = new Set(["checkbox", "radio", "file", "range", "hidden", "color"])

function Input({ className, type, label, placeholder, ...props }) {
  // Label flottant Watermelon : via `label`, ou via `placeholder` (le texte devient
  // le label). Exclu : sidebar (`data-sidebar`) et types sans texte.
  const floatingLabel =
    label ??
    (placeholder && !props["data-sidebar"] && !NON_FLOATING_TYPES.has(type) ? placeholder : undefined)
  if (floatingLabel) {
    return <FloatingInput label={floatingLabel} type={type} className={className} {...props} />
  }
  if (placeholder) props.placeholder = placeholder
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "dark:bg-input/30 border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 disabled:bg-input/50 dark:disabled:bg-input/80 h-10 rounded-lg border bg-transparent px-2.5 py-2.5 text-base transition-colors file:h-6 file:text-sm file:font-medium focus-visible:ring-3 aria-invalid:ring-3 md:text-sm file:text-foreground placeholder:text-muted-foreground w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
