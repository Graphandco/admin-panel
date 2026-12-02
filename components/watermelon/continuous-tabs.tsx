'use client';
import "./motion-global";

import { useId, useState, type FC } from 'react';
import { motion, LayoutGroup } from 'motion/react';
import { cn } from '@/lib/utils';

interface TabItem {
  id: string;
  label: string;
}

interface ContinuousTabsProps {
  tabs?: TabItem[];
  defaultActiveId?: string;
  /** Mode contrôlé : si fourni, pilote l'onglet actif depuis le parent. */
  value?: string;
  onChange?: (id: string) => void;
  className?: string;
  /** Boutons plus compacts (filtres de liste). */
  compact?: boolean;
}

const DEFAULT_TABS: TabItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'interactions', label: 'Interactions' },
  { id: 'resources', label: 'Resources' },
  { id: 'docs', label: 'Docs' },
];

export const ContinuousTabs: FC<ContinuousTabsProps> = ({
  tabs = DEFAULT_TABS,
  defaultActiveId = 'home',
  value,
  onChange,
  className,
  compact = false,
}) => {
  const isControlled = value !== undefined;
  const [internalActive, setInternalActive] = useState<string>(defaultActiveId);
  const active = isControlled ? (value as string) : internalActive;
  // layoutId unique par instance : plusieurs ContinuousTabs peuvent coexister sur une page
  const layoutId = `active-pill-${useId()}`;

  const handleChange = (id: string) => {
    if (!isControlled) setInternalActive(id);
    onChange?.(id);
  };

  return (
    <LayoutGroup>
      <nav
        className={cn(
          'border-2 border-border bg-background shadow-[inset_0_-2px_4px_hsl(var(--foreground)/0.08), inset_0_1px_0_hsl(var(--background)/0.9), 0_4px_12px_hsl(var(--foreground)/0.03)] relative flex w-fit items-center gap-0.5 rounded-lg border p-1 transition-all duration-300 sm:gap-1 sm:p-1.5',
          className,
        )}
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleChange(tab.id)}
              className={cn(
                'relative rounded-lg outline-none',
                compact
                  ? 'px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm'
                  : 'px-4 py-2 sm:px-6 sm:py-3',
              )}
            >
              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 30,
                    mass: 0.9,
                  }}
                  className="bg-foreground absolute inset-0 rounded-lg shadow-xs"
                />
              )}

              <motion.span
                layout="position"
                className={`relative z-10 font-semibold transition-colors duration-200 ${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} ${
                  isActive
                    ? 'text-background'
                    : 'text-muted-foreground hover:text-foreground'
                } `}
              >
                {tab.label}
              </motion.span>
            </button>
          );
        })}
      </nav>
    </LayoutGroup>
  );
};
