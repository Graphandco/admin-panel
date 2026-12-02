"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import {
   Tooltip,
   TooltipTrigger,
   TooltipContent,
} from "@/components/watermelon/tooltip";
import {
   HoverCard,
   HoverCardTrigger,
   HoverCardContent,
} from "@/components/watermelon/hover-card";
import { cn } from "@/lib/utils";
import {
   RefreshCwIcon,
   Loader2Icon,
   ExternalLinkIcon,
   CopyIcon,
   CheckIcon,
   Ban,
} from "lucide-react";

function CopyIpButton({ ip }) {
   const [copied, setCopied] = useState(false);
   const handleCopy = () => {
      navigator.clipboard.writeText(ip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
   };
   return (
      <Tooltip>
         <TooltipTrigger asChild>
            <button
               type="button"
               onClick={handleCopy}
               className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "h-7 w-7 hover:text-primary cursor-pointer",
               )}
            >
               {copied ? (
                  <CheckIcon className="size-3.5 text-status-ok" />
               ) : (
                  <CopyIcon className="size-3.5" />
               )}
            </button>
         </TooltipTrigger>
         <TooltipContent side="top">
            {copied ? "Copié !" : "Copier l'IP"}
         </TooltipContent>
      </Tooltip>
   );
}

export const ACTIVE_THRESHOLD_MS = 5 * 60 * 1000; // 5 minutes

export function isDeviceActive(device) {
   const lastSeen = device.lastSeen;
   if (!lastSeen) return false;
   const ts =
      typeof lastSeen === "string"
         ? new Date(lastSeen).getTime()
         : lastSeen * 1000;
   return Date.now() - ts < ACTIVE_THRESHOLD_MS;
}

function getDeviceIp(device) {
   const addrs = device.addresses ?? device.addrs ?? [];
   const list = Array.isArray(addrs) ? addrs : [];
   const str = (a) => {
      const s = typeof a === "string" ? a : (a?.addr ?? a?.Addr ?? "");
      return s.split("/")[0] || s; // strip CIDR suffix
   };
   const ipv4 =
      list.map(str).find((a) => a && !a.includes(":")) ??
      list.map(str).find(Boolean);
   return ipv4 ?? "-";
}

/** URL : utilise name tel quel (ex: ipad-air-4.springbok-arcturus.ts.net) */
function getDeviceUrl(device) {
   const name = device.name ?? device.hostname ?? device.id;
   if (!name) return null;
   return `https://${name}`;
}

/** Nom affiché : tronque le suffixe tailnet (ex: ipad-air-4.springbok-arcturus.ts.net → ipad-air-4) */
function getDeviceDisplayName(device, tailnet) {
   const fullName = device.name ?? device.hostname ?? device.id ?? "";
   if (!fullName) return "-";
   if (!tailnet || !fullName.endsWith("." + tailnet)) return fullName;
   return fullName.slice(0, -(tailnet.length + 1)); // retire .tailnet
}

function formatDateTime(value) {
   if (!value) return "—";
   const ts =
      typeof value === "string" ? new Date(value) : new Date(value * 1000);
   if (Number.isNaN(ts.getTime())) return String(value);
   return ts.toLocaleString("fr-FR", {
      dateStyle: "short",
      timeStyle: "short",
   });
}

function StatusBadge({ active }) {   return (
      <span
         className={cn(
            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
            active
               ? "bg-status-ok/20 text-status-ok"
               : "bg-slate-500/20 text-slate-600 dark:text-slate-400",
         )}
      >
         {active && <CheckIcon className="size-3.5" />}
         {!active && <Ban className="size-3.5" />}
         {active ? "Actif" : "Inactif"}
      </span>
   );
}

export function DevicesTab({ devices = [], tailnet, loading, error, onRefresh }) {
   if (error) {
      return (
         <Card className="my-6 p-6">
            <div className="text-destructive flex items-center gap-3">
               <p>{error}</p>
               {onRefresh && (
                  <button
                     onClick={onRefresh}
                     className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                     )}
                  >
                     <RefreshCwIcon className="size-4 mr-1" />
                     Réessayer
                  </button>
               )}
            </div>
         </Card>
      );
   }

   return (
      <div className="my-6">
         <Card className="mb-6 p-0">
            <CardContent className="px-0">
               <Table>
                  <TableHeader className="bg-muted text-white">
                     <TableRow>
                        <TableHead>
                           <span className="pl-2">Appareil</span>
                        </TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>IP</TableHead>
                        <TableHead>URL</TableHead>
                     </TableRow>
                  </TableHeader>
                  <TableBody>
                     {loading ? (
                        <TableRow>
                           <TableCell colSpan={4} className="text-center py-8">
                              <Loader2Icon className="size-6 animate-spin mx-auto text-muted-foreground" />
                           </TableCell>
                        </TableRow>
                     ) : devices.length === 0 ? (
                        <TableRow>
                           <TableCell
                              colSpan={4}
                              className="text-center py-8 text-muted-foreground"
                           >
                              Aucun appareil
                           </TableCell>
                        </TableRow>
                     ) : (
                        devices.map((device) => {
                           const active = isDeviceActive(device);
                           const url = getDeviceUrl(device);
                           const displayName = getDeviceDisplayName(
                              device,
                              tailnet,
                           );
                           return (
                              <TableRow key={device.id}>
                                 <TableCell className="font-medium text-sm">
                                    <HoverCard>
                                       <HoverCardTrigger asChild>
                                          <span className="pl-2 cursor-help underline decoration-border decoration-dotted underline-offset-4">
                                             {displayName}
                                          </span>
                                       </HoverCardTrigger>
                                       <HoverCardContent
                                          align="start"
                                          className="w-72"
                                       >
                                          <p className="text-sm font-semibold text-foreground">
                                             {device.name || displayName}
                                          </p>
                                          <dl className="mt-2 space-y-1 text-xs text-muted-foreground">
                                             <div className="flex justify-between gap-3">
                                                <dt>Système</dt>
                                                <dd className="text-foreground">
                                                   {device.os || "—"}
                                                </dd>
                                             </div>
                                             <div className="flex justify-between gap-3">
                                                <dt>Client</dt>
                                                <dd className="text-foreground">
                                                   {device.clientVersion || "—"}
                                                </dd>
                                             </div>
                                             <div className="flex justify-between gap-3">
                                                <dt>IP</dt>
                                                <dd className="text-foreground">
                                                   {getDeviceIp(device)}
                                                </dd>
                                             </div>
                                             <div className="flex justify-between gap-3">
                                                <dt>Ajouté le</dt>
                                                <dd className="text-foreground">
                                                   {formatDateTime(
                                                      device.created,
                                                   )}
                                                </dd>
                                             </div>
                                             <div className="flex justify-between gap-3">
                                                <dt>Dernière activité</dt>
                                                <dd className="text-foreground">
                                                   {formatDateTime(
                                                      device.lastSeen,
                                                   )}
                                                </dd>
                                             </div>
                                          </dl>
                                       </HoverCardContent>
                                    </HoverCard>
                                 </TableCell>
                                 <TableCell>
                                    <StatusBadge active={active} />
                                 </TableCell>
                                 <TableCell className="text-sm">
                                    <span className="inline-flex items-center gap-1.5">
                                       <span className="min-w-24">
                                          {getDeviceIp(device)}
                                       </span>
                                       {getDeviceIp(device) !== "-" && (
                                          <CopyIpButton
                                             ip={getDeviceIp(device)}
                                          />
                                       )}
                                    </span>
                                 </TableCell>
                                 <TableCell>
                                    {url ? (
                                       <a
                                          href={url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 pr-2  hover:text-primary"
                                       >
                                          {url.replace(/^https?:\/\//, "")}
                                          <ExternalLinkIcon className="size-3" />
                                       </a>
                                    ) : (
                                       "-"
                                    )}
                                 </TableCell>
                              </TableRow>
                           );
                        })
                     )}
                  </TableBody>
               </Table>
            </CardContent>
         </Card>
      </div>
   );
}
