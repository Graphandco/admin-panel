'use client';
import "./motion-global";

import { type JSX, useState } from 'react';
import { motion, type Transition } from 'motion/react';
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { cn } from '@/lib/utils';

const SPRING: Transition = {
  type: 'spring',
  bounce: 0.55,
  duration: 1,
};

export interface SplitButtonItem {
  label: string;
  onClick?: () => void;
}

export interface SplitButtonProps {
  mainButton?: string;
  onMainClick?: () => void;
  items?: SplitButtonItem[];
  /** @deprecated conservé pour compat : labels simples sans action. */
  buttons?: string[];
  className?: string;
  buttonClassName?: string;
}

export default function SplitButton({
  mainButton = 'New Project',
  onMainClick,
  items,
  buttons = ['iOS', 'macOS', 'tvOS'],
  className,
  buttonClassName,
}: SplitButtonProps = {}): JSX.Element {
  const [open, setOpen] = useState<boolean>(false);

  const options: SplitButtonItem[] =
    items ?? buttons.map((label) => ({ label }));

  return (
    <div
      className={cn(
        'relative flex h-10 w-fit items-center justify-center font-semibold',
        className,
      )}
    >
      <motion.button
        layout
        transition={SPRING}
        onClick={() => (open ? setOpen(false) : onMainClick?.() ?? setOpen(true))}
        className={cn(
          'bg-primary text-primary-foreground border border-primary absolute z-10 rounded-lg px-4 py-2 text-sm tracking-tight whitespace-nowrap shadow-sm',
          buttonClassName,
        )}
        initial={false}
        animate={{
          scaleX: open ? 1.5 : 1,
          scaleY: open ? 0.9 : 1,
          opacity: open ? 0 : 1,
          filter: open ? 'blur(8px)' : 'blur(0px)',
          pointerEvents: open ? 'none' : 'auto',
        }}
        whileHover={{ scale: 1 }}
        whileTap={{ scale: 1.15 }}
      >
        {mainButton}
      </motion.button>

      {/* Invisible sizing copy so the container keeps the main button's size */}
      <span className="invisible px-4 py-2 text-sm whitespace-nowrap" aria-hidden>
        {mainButton}
      </span>

      <motion.div
        layout
        transition={SPRING}
        className="absolute inset-0 z-0 flex items-center justify-center gap-2"
        initial={false}
        animate={{
          scaleX: open ? 1 : 0.2,
          scaleY: open ? 1 : 0.9,
          opacity: open ? 1 : 0,
          filter: open ? 'blur(0px)' : 'blur(8px)',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <motion.button
          onClick={() => setOpen(false)}
          aria-label="Fermer"
          className="bg-card text-foreground border border-border flex items-center justify-center rounded-lg p-2 tracking-tight"
          whileHover={{ scale: 1 }}
          whileTap={{ scale: 1.15 }}
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
        </motion.button>

        {options.map((item) => (
          <motion.button
            key={item.label}
            onClick={() => {
              item.onClick?.();
              setOpen(false);
            }}
            className="bg-card text-foreground border border-border rounded-lg px-4 py-2 text-sm tracking-tight hover:bg-muted"
            whileHover={{ scale: 1 }}
            whileTap={{ scale: 1.05 }}
          >
            {item.label}
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
