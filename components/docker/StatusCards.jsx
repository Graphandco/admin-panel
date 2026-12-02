"use client";

import { WigglingCards } from "@/components/watermelon/wiggling-cards";
import { PruneBuildCacheButton } from "@/components/docker/PruneBuildCacheButton";
import { Container, PlayIcon, SquareIcon, HardDriveIcon } from "lucide-react";

export function StatusCards({
   total = 0,
   running = 0,
   stopped = 0,
   buildCacheSize = null,
   onBuildCachePruned,
}) {
   const cacheLabel = buildCacheSize || "—";
   const runningPct = total > 0 ? Math.round((running / total) * 100) : 0;
   const stoppedPct = total > 0 ? Math.round((stopped / total) * 100) : 0;

   const cards = [
      {
         id: 0,
         icon: Container,
         percentage: `${running} actifs`,
         value: String(total),
         label: "Containers — total",
      },
      {
         id: 1,
         icon: PlayIcon,
         percentage: `${runningPct}%`,
         value: String(running),
         label: "En cours d’exécution",
      },
      {
         id: 2,
         icon: SquareIcon,
         percentage: `${stoppedPct}%`,
         value: String(stopped),
         label: "Arrêtés",
      },
      {
         id: 3,
         icon: HardDriveIcon,
         percentage: "safe à vider",
         value: cacheLabel,
         label: "Build cache Docker",
         action: (
            <PruneBuildCacheButton
               size="sm"
               variant="secondary"
               label="Vider"
               cacheSizeLabel={
                  buildCacheSize && buildCacheSize !== "—" ? buildCacheSize : null
               }
               onDone={onBuildCachePruned}
            />
         ),
      },
   ];

   return (
      <div className="mb-6 overflow-x-hidden">
         <WigglingCards
            cards={cards}
            className="flex flex-col items-center py-2"
         />
      </div>
   );
}
