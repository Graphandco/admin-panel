"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Source : https://registry.watermelon.sh/r/floating-input.json
// Adapté au panel : état « rempli » en CSS pur (`placeholder-shown`) pour que les
// inputs contrôlés / pré-remplis flottent dès le rendu, label dans le champ (pas de
// fond de label : compatible cartes translucides), couleurs via tokens uniquement.

type FloatingInputProps = React.ComponentProps<"input"> & {
  label: string;
};

// Types dont le navigateur affiche toujours un contenu (jamais « vide »).
const ALWAYS_FLOATED = new Set(["date", "datetime-local", "time", "month", "week", "file"]);

export function FloatingInput({ label, className, id, type, placeholder: _placeholder, ...props }: FloatingInputProps) {
  // `placeholder` est ignoré : il sert de label (géré par ui/input). Le champ garde
  // un placeholder « blanc » pour que `placeholder-shown` pilote le label.
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const floated = type ? ALWAYS_FLOATED.has(type) : false;
  // Champs de recherche avec icône à gauche (pl-8) : le label se décale pour ne pas la recouvrir.
  const labelStart = /(^|\s)pl-8(\s|$)/.test(className ?? "") ? "start-8" : "start-3";

  return (
    <div className="relative w-full" data-slot="floating-input">
      <input
        id={inputId}
        type={type}
        data-slot="input"
        placeholder=" "
        className={cn(
          "peer h-12 w-full min-w-0 rounded-lg border border-input bg-transparent px-3 pt-4 pb-1 text-base outline-none transition-colors md:text-sm",
          "dark:bg-input/30 focus-visible:border-primary",
          "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className={cn(
          "pointer-events-none absolute max-w-[calc(100%-1.5rem)] truncate text-muted-foreground transition-all duration-200 motion-reduce:transition-none",
          labelStart,
          "top-1/2 -translate-y-1/2 text-sm",
          "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-primary",
          "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs",
          floated && "top-2 translate-y-0 text-xs",
        )}
      >
        {label}
      </label>
    </div>
  );
}
