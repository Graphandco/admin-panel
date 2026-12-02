"use client";

import Link from "next/link";
import { useCachedSWR } from "@/hooks/use-cached-swr";
import {
   Card,
   CardContent,
   CardHeader,
   CardTitle,
   CardAction,
} from "@/components/ui/card";
import {
   Loader2Icon,
   RefreshCwIcon,
   UsersIcon,
   ShieldCheckIcon,
   UserCogIcon,
   GlobeIcon,
} from "lucide-react";
import {
   Avatar,
   AvatarFallback,
} from "@/components/watermelon/avatar";
import { wordpressConnexions } from "@/app/actions/wordpress";

export const WORDPRESS_CONNEXIONS_KEY = "wordpress-connexions";

function formatLogin(iso) {
   if (!iso) return "—";
   const d = new Date(iso);
   if (Number.isNaN(d.getTime())) return iso;
   return d.toLocaleString("fr-FR", {
      dateStyle: "short",
      timeStyle: "short",
   });
}

function initials(name) {
   return (
      String(name || "?")
         .trim()
         .split(/[\s._-]+/)
         .filter(Boolean)
         .slice(0, 2)
         .map((part) => part[0].toUpperCase())
         .join("") || "?"
   );
}

function SessionLine({ c, compact = false }) {
   return (
      <div className="flex items-center justify-between gap-3 min-w-0">
         <span className="flex items-center gap-2 min-w-0">
            <Avatar className="size-6 shrink-0 border border-border/60">
               <AvatarFallback className="text-[10px] font-semibold text-foreground">
                  {initials(c.user)}
               </AvatarFallback>
            </Avatar>
            <span className="text-xs md:text-sm font-medium text-white truncate">
               {c.user}
            </span>
         </span>
         <span className="text-xs text-muted-foreground truncate shrink-0">
            {c.site_name ? (
               <a
                  href={c.site_url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline inline-flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
               >
                  <GlobeIcon className="size-3 shrink-0" />
                  <span className="truncate">{c.site_name}</span>
               </a>
            ) : (
               "—"
            )}
            {!compact ? (
               <span className="hidden sm:inline">
                  {" "}
                  · {formatLogin(c.login)}
               </span>
            ) : null}
         </span>
      </div>
   );
}

export default function ConnexionsCard({ variant = "home" }) {
   const {
      data,
      error: fetchError,
      isLoading: loading,
      mutate,
   } = useCachedSWR(WORDPRESS_CONNEXIONS_KEY, () => wordpressConnexions());
   const error = fetchError?.message || null;

   const connexions = data?.connexions || [];
   const count = data?.count ?? connexions.length;
   const superAdmins = data?.super_admins || [];
   const administrators = data?.administrators || [];
   const sessionsError = data?.sessions_error || null;

   async function load() {
      await mutate();
   }

   if (error) {
      return (
         <Card className="h-full">
            <CardContent className="py-4 md:py-6">
               <div className="text-destructive flex items-center gap-3">
                  <p className="text-xs md:text-sm">{error}</p>
                  <button
                     onClick={load}
                     className="inline-flex items-center gap-1 text-xs md:text-sm underline"
                  >
                     <RefreshCwIcon className="size-4" />
                     Réessayer
                  </button>
               </div>
            </CardContent>
         </Card>
      );
   }

   const icon = (
      <div className="size-8 shrink-0 p-1.5 md:p-2 bg-status-ok/10 border border-status-ok/20 rounded-md flex items-center justify-center md:mr-2">
         <UsersIcon className="size-5 text-status-ok opacity-90" />
      </div>
   );

   const header = (
      <>
         <CardTitle className="flex items-center gap-1.5 md:gap-2 min-w-0">
            {icon}
            <span className="text-sm md:text-lg font-medium text-white truncate">
               Connectés
            </span>
         </CardTitle>
         <CardAction>
            {loading ? (
               <Loader2Icon className="size-5 md:size-6 animate-spin text-muted-foreground" />
            ) : (
               <span className="text-xl md:text-2xl font-bold tabular-nums">
                  {count}
               </span>
            )}
         </CardAction>
      </>
   );

   if (variant === "home") {
      const preview = connexions.slice(0, 3);
      return (
         <Link href="/wordpress/dashboard">
            <Card className="h-full cursor-pointer hover:border-muted-foreground/30 transition-colors">
               <CardHeader>{header}</CardHeader>
               <CardContent className="space-y-1.5">
                  <p className="text-muted-foreground text-xs md:text-sm">
                     {loading
                        ? "Chargement..."
                        : count === 0
                          ? "Aucune session active"
                          : `${count} session${count > 1 ? "s" : ""} active${count > 1 ? "s" : ""}`}
                  </p>
                  {preview.length > 0 && (
                     <div className="space-y-1 border-t border-border/50 pt-2">
                        {preview.map((c, i) => (
                           <SessionLine key={`${c.user}-${c.login}-${i}`} c={c} compact />
                        ))}
                        {count > preview.length && (
                           <p className="text-xs text-muted-foreground">
                              +{count - preview.length} autre
                              {count - preview.length > 1 ? "s" : ""}
                           </p>
                        )}
                     </div>
                  )}
               </CardContent>
            </Card>
         </Link>
      );
   }

   // variant "dashboard" : détails complets
   return (
      <Card>
         <CardHeader>{header}</CardHeader>
         <CardContent className="space-y-3">
            {sessionsError ? (
               <p className="text-xs md:text-sm text-amber-500">
                  Sessions partielles : {sessionsError}
               </p>
            ) : null}
            {loading && connexions.length === 0 ? (
               <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
            ) : connexions.length === 0 ? (
               <p className="text-xs md:text-sm text-muted-foreground">
                  Aucune session active sur le réseau
               </p>
            ) : (
               <ul className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {connexions.map((c, i) => (
                     <li
                        key={`${c.user}-${c.login}-${i}`}
                        className="rounded-lg border border-border/50 bg-muted/30 px-3 py-2"
                     >
                        <SessionLine c={c} />
                        <p className="text-xs text-muted-foreground mt-1 sm:hidden">
                           {formatLogin(c.login)}
                        </p>
                     </li>
                  ))}
               </ul>
            )}
            {(superAdmins.length > 0 || administrators.length > 0) && (
               <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border/50 pt-2 text-xs text-muted-foreground">
                  {superAdmins.length > 0 && (
                     <span className="inline-flex items-center gap-1.5">
                        <ShieldCheckIcon className="size-3.5 text-amber-500" />
                        {superAdmins.length} super-admin
                        {superAdmins.length > 1 ? "s" : ""}
                        {variant === "dashboard" && (
                           <span className="opacity-70">
                              ({superAdmins.join(", ")})
                           </span>
                        )}
                     </span>
                  )}
                  {administrators.length > 0 && (
                     <span className="inline-flex items-center gap-1.5">
                        <UserCogIcon className="size-3.5 text-[#21759b]" />
                        {administrators.length} administrateur
                        {administrators.length > 1 ? "s" : ""}
                        <span className="opacity-70">
                           (
                           {administrators
                              .map((a) => a.display_name || a.user_login)
                              .join(", ")}
                           )
                        </span>
                     </span>
                  )}
               </div>
            )}
         </CardContent>
      </Card>
   );
}
