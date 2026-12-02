"use client";

// Variante Watermelon live (`@/components/watermelon/select`, radix) : mêmes exports et
// mêmes `data-slot` que l'ancienne primitive base-ui. Les usages métier du panel se
// limitent à `value` / `onValueChange` / `defaultValue` / `disabled` (Root), `placeholder`
// (Value), `size` (Trigger), `className` (Content) et `value` / `disabled` (Item) —
// tous compatibles radix (vérifié par grep ; aucun `render=`, `items=`,
// `alignItemWithTrigger` ou `side=` métier).
export {
   Select,
   SelectContent,
   SelectGroup,
   SelectItem,
   SelectLabel,
   SelectScrollDownButton,
   SelectScrollUpButton,
   SelectSeparator,
   SelectTrigger,
   SelectValue,
} from "@/components/watermelon/select";
