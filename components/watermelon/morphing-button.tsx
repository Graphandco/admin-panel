'use client';
import "./motion-global";
import React, { useState, useRef, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FaBell } from 'react-icons/fa6';
import { cn } from '@/lib/utils';

interface MorphingButtonProps {
  buttonText?: string;
  /** Texte du bouton une fois le champ ouvert (ex. « Créer »). */
  submitText?: string;
  placeholder?: string;
  inputType?: string;
  icon?: ReactNode;
  onSubmit?: (value: string) => void;
  className?: string;
  buttonClassName?: string;
}

export const MorphingButton: React.FC<MorphingButtonProps> = ({
  buttonText = 'Notify Me',
  submitText,
  placeholder = 'Email',
  inputType = 'email',
  icon,
  onSubmit,
  className = '',
  buttonClassName = '',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [value, setValue] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const submit = () => {
    if (!value) return;
    onSubmit?.(value);
    setIsExpanded(false);
    setValue('');
  };

  const handleToggle = (e: React.MouseEvent) => {
    if (!isExpanded) {
      e.stopPropagation();
      setIsExpanded(true);
    } else {
      submit();
    }
  };

  const springConfig = {
    type: 'spring',
    stiffness: 240,
    damping: 18,
    mass: 1.1,
  } as const;

  return (
    <div className={cn('flex', className)}>
      <motion.div
        ref={containerRef}
        layout
        transition={springConfig}
        className={cn(
          'border-border/60 relative flex rounded-lg items-center overflow-hidden border-[1.1px] transition-colors duration-300',
          isExpanded ? 'bg-card w-84 p-1 shadow-sm' : 'bg-card w-auto p-0',
        )}
      >
        <AnimatePresence mode="popLayout">
          {isExpanded && (
            <motion.div
              key="input-container"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ ...springConfig }}
              className="flex flex-1 items-center px-4"
            >
              <motion.input
                ref={inputRef}
                layout
                type={inputType}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                className="text-card-foreground placeholder:text-muted-foreground w-full bg-transparent text-base font-semibold transition-colors outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') submit();
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          layout
          onClick={handleToggle}
          transition={springConfig}
          className={cn(
            'relative flex items-center justify-center gap-2 rounded-lg font-bold whitespace-nowrap transition-colors duration-300 bg-primary text-primary-foreground hover:bg-primary/90',
            isExpanded ? 'px-4 py-2 text-sm' : 'px-5 py-2.5 text-sm',
            buttonClassName,
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {!isExpanded && (
              <motion.span
                key="icon"
                layout
                className="origin-end"
                initial={{ opacity: 0, scale: 0, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0, filter: 'blur(4px)' }}
                transition={springConfig}
              >
                {icon ?? <FaBell className="text-primary-foreground size-4" />}
              </motion.span>
            )}
          </AnimatePresence>

          <motion.span layout="position" className="tracking-tight">
            {isExpanded && submitText ? submitText : buttonText}
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
};
