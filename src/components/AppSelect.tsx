"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  label: string;
  value: string;
  sublabel?: string;
}

interface AppSelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  icon?: React.ReactNode;
}

export function AppSelect({
  label,
  value,
  options,
  onChange,
  icon,
}: AppSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected =
    options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]/75">
        {icon}
        {label}
      </label>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`mt-2 flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all duration-150 ${
          open
            ? "border-[#FF5500] bg-white ring-4 ring-[#FF5500]/10"
            : "border-[#0A0A0A]/14 bg-[#FAFAFA] hover:border-[#0A0A0A]/30 hover:bg-white"
        }`}
      >
        <span className="truncate text-[#0A0A0A]">{selected?.label}</span>
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${
            open
              ? "bg-[#FF5500] text-white"
              : "bg-[#0A0A0A]/[0.06] text-[#0A0A0A]/70"
          }`}
        >
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 right-0 top-full z-40 mt-2 max-h-64 overflow-y-auto rounded-xl border border-[#0A0A0A]/12 bg-white p-1.5 shadow-[0_20px_50px_-12px_rgba(10,10,10,0.22)]"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-[#FFF4EE] font-bold text-[#0A0A0A]"
                      : "font-medium text-[#2E2E2E] hover:bg-[#F5F5F5]"
                  }`}
                >
                  <div>
                    <div>{opt.label}</div>
                    {opt.sublabel && (
                      <div className="text-[11px] font-normal text-[#666666]">
                        {opt.sublabel}
                      </div>
                    )}
                  </div>
                  {isSelected && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5500] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
