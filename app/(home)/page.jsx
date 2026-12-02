"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { mutate as globalMutate } from "swr";
import { CommandSearch } from "@/components/watermelon/command-search";
import {
   HomeIcon,
   ContainerIcon,
   ScrollTextIcon,
   GlobeIcon,
   ShieldAlertIcon,
   HistoryIcon,
   GaugeIcon,
   HardDriveIcon,
   DatabaseBackupIcon,
   UsersIcon,
   RocketIcon,
   SettingsIcon,
   WifiIcon,
   ServerIcon,
   WavesIcon,
   LayoutGridIcon,
   RefreshCwIcon,
} from "lucide-react";
import { FaWordpress } from "react-icons/fa6";
import { useCachedSWR } from "@/hooks/use-cached-swr";
import { useAutoRefresh } from "@/hooks/use-auto-refresh";
import DockerCard from "@/components/home/DockerCard";
import SitesCard from "@/components/home/SitesCard";
import TailscaleCard from "@/components/home/TailscaleCard";
import SeaweedfsCard from "@/components/home/SeaweedfsCard";
import Fail2banCard, {
   FAIL2BAN_HOME_KEY,
} from "@/components/home/Fail2banCard";
import AlertsCard from "@/components/home/AlertsCard";
import VpsStatsHomeCards from "@/components/home/VpsStatsHomeCards";
import PluginsCard from "@/components/wordpress/PluginsCard";
import ConnexionsCard, {
   WORDPRESS_CONNEXIONS_KEY,
} from "@/components/wordpress/ConnexionsCard";
import RefreshButton from "@/components/refresh-button";
import { getSystemStats } from "@/app/actions/system";
import { AGENCE_SITES_KEY } from "@/components/agence/SitesPage";
import { WORDPRESS_PLUGINS_KEY } from "@/components/wordpress/PluginsCard";
import { SEAWEEDFS_KEY } from "@/components/seaweedfs/SeaweedfsPage";
import { ALERTS_OVERVIEW_KEY } from "@/components/monitoring/AlertsPage";

function formatUptime(seconds) {
   if (!seconds || seconds < 0) return "—";
   const days = Math.floor(seconds / 86400);
   const hours = Math.floor((seconds % 86400) / 3600);
   const mins = Math.floor((seconds % 3600) / 60);
   const parts = [];
   if (days > 0) parts.push(`${days} j`);
   if (hours > 0) parts.push(`${hours} h`);
   parts.push(`${mins} min`);
   return parts.join(" ");
}

const NAV_ITEMS = [
   { id: "home", title: "Accueil", section: "Navigation", icon: <HomeIcon size={16} />, href: "/" },
   { id: "docker", title: "Docker — conteneurs", section: "Navigation", icon: <ContainerIcon size={16} />, href: "/docker" },
   { id: "logs", title: "Logs (Docker / Caddy)", section: "Navigation", icon: <ScrollTextIcon size={16} />, href: "/logs" },
   { id: "sites", title: "Monitoring — sites", section: "Navigation", icon: <GlobeIcon size={16} />, href: "/monitoring/sites" },
   { id: "alertes", title: "Monitoring — alertes", section: "Navigation", icon: <ShieldAlertIcon size={16} />, href: "/monitoring/alertes" },
   { id: "activite", title: "Monitoring — activité", section: "Navigation", icon: <HistoryIcon size={16} />, href: "/monitoring/activite" },
   { id: "stats", title: "VPS — stats", section: "Navigation", icon: <GaugeIcon size={16} />, href: "/vps/stats" },
   { id: "stockage", title: "VPS — stockage", section: "Navigation", icon: <HardDriveIcon size={16} />, href: "/vps/stockage" },
   { id: "backups", title: "VPS — backups", section: "Navigation", icon: <DatabaseBackupIcon size={16} />, href: "/vps/backups" },
   { id: "wordpress", title: "WordPress — dashboard", section: "Navigation", icon: <FaWordpress size={16} />, href: "/wordpress/dashboard" },
   { id: "clients", title: "Clients", section: "Navigation", icon: <UsersIcon size={16} />, href: "/clients" },
   { id: "deploy", title: "Déploiements (registry)", section: "Navigation", icon: <RocketIcon size={16} />, href: "/deploy" },
   { id: "apps", title: "VPS — apps", section: "Navigation", icon: <LayoutGridIcon size={16} />, href: "/vps/apps" },
   { id: "tailscale", title: "Tailscale", section: "Navigation", icon: <WifiIcon size={16} />, href: "/tailscale" },
   { id: "caddy", title: "Caddy", section: "Navigation", icon: <ServerIcon size={16} />, href: "/caddy" },
   { id: "seaweedfs", title: "SeaweedFS", section: "Navigation", icon: <WavesIcon size={16} />, href: "/seaweedfs" },
   { id: "nas", title: "NAS", section: "Navigation", icon: <HardDriveIcon size={16} />, href: "/nas" },
   { id: "settings", title: "Réglages", section: "Navigation", icon: <SettingsIcon size={16} />, href: "/settings" },
];

export default function Page() {
   const router = useRouter();
   const {
      data: stats,
      isLoading: loading,
      isValidating,
      mutate,
   } = useCachedSWR("vps-stats", () => getSystemStats());
   const uptime = stats?.uptime ?? null;

   useAutoRefresh(mutate);

   async function handleRefresh() {
      await Promise.all([
         mutate(),
         globalMutate("docker-ps"),
         globalMutate(AGENCE_SITES_KEY),
         globalMutate("tailscale-info"),
         globalMutate(WORDPRESS_PLUGINS_KEY),
         globalMutate(SEAWEEDFS_KEY),
         globalMutate(FAIL2BAN_HOME_KEY),
         globalMutate(ALERTS_OVERVIEW_KEY),
         globalMutate(WORDPRESS_CONNEXIONS_KEY),
      ]);
   }

   return (
      <div className="grid gap-6">
         <header className="flex flex-wrap justify-between items-center gap-4">
            <div>
               {uptime != null && (
                  <span className="inline-block px-3 py-1.5 rounded-lg bg-card text-primary border border-primary text-sm font-medium">
                     Uptime : {formatUptime(uptime)}
                  </span>
               )}
            </div>
            <div className="flex items-center gap-2">
               <CommandSearch
                  placeholder="Rechercher une page…"
                  shortcutLabel="F"
                  items={[
                     ...NAV_ITEMS.map((n) => ({
                        ...n,
                        action: () => router.push(n.href),
                     })),
                     {
                        id: "refresh",
                        title: "Rafraîchir toutes les cartes",
                        section: "Actions",
                        icon: <RefreshCwIcon size={16} />,
                        action: () => handleRefresh(),
                     },
                  ]}
               />
               <RefreshButton
                  onClick={handleRefresh}
                  loading={loading || isValidating}
               />
            </div>
         </header>

         {/* Ligne 1 : RAM / CPU / Disque + Sites */}
         <div className="grid gap-6 grid-cols-1 lg:grid-cols-[3fr_1fr] min-w-0">
            <div className="flex min-w-0">
               <VpsStatsHomeCards />
            </div>
            <div className="min-w-0 max-md:hidden">
               <SitesCard />
            </div>
         </div>

         {/* Mobile */}
         <div className="grid gap-3 md:gap-6 grid-cols-2 md:hidden min-w-0">
            <div className="min-w-0">
               <SitesCard />
            </div>
            <Link href="/docker" className="min-w-0">
               <DockerCard />
            </Link>
            <div className="min-w-0">
               <TailscaleCard />
            </div>
            <Link href="/wordpress/plugins" className="min-w-0">
               <PluginsCard />
            </Link>
            <div className="min-w-0">
               <ConnexionsCard variant="home" />
            </div>
            <div className="min-w-0">
               <SeaweedfsCard />
            </div>
            <div className="min-w-0">
               <AlertsCard />
            </div>
            <div className="min-w-0">
               <Fail2banCard />
            </div>
         </div>

         {/* Tablette / desktop */}
         <div className="hidden md:grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-7">
            <AlertsCard />
            <Link href="/docker">
               <DockerCard />
            </Link>
            <TailscaleCard />
            <Link href="/wordpress/plugins">
               <PluginsCard />
            </Link>
            <ConnexionsCard variant="home" />
            <SeaweedfsCard />
            <Fail2banCard />
         </div>
      </div>
   );
}
