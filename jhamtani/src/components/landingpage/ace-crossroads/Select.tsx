"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * Themed dropdown that replaces the native <select> (whose OS popup can't be styled).
 * Submits its value through a hidden input, so it works inside a normal <form>.
 */
export default function Select({
  name,
  options,
  placeholder,
  defaultValue = "",
  tone = "light",
  variant = "underline",
  onValueChange,
}: {
  name: string;
  options: string[];
  placeholder: string;
  defaultValue?: string;
  tone?: "light" | "dark";
  variant?: "underline" | "box";
  onValueChange?: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const dark = tone === "dark";

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const choose = (v: string) => {
    setValue(v);
    onValueChange?.(v);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      // Close only the dropdown, not a surrounding modal
      if (open) e.stopPropagation();
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHi(Math.max(0, options.indexOf(value)));
        return;
      }
      setHi((h) => (h + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open && hi >= 0) {
      e.preventDefault();
      choose(options[hi]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div ref={root} className="relative" onKeyDown={onKey}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={`group flex w-full cursor-pointer items-center justify-between text-left outline-none transition-colors ${
          variant === "box"
            ? `rounded-none border bg-[#faf9f7] px-4 py-3 text-[14px] ${
                open ? "border-copper" : "border-zinc-200"
              } ${value ? "text-ink" : "text-zinc-400"} focus-visible:border-copper`
            : `border-0 border-b bg-transparent px-1 py-3.5 text-[15px] ${
                dark
                  ? `${open ? "border-gold" : "border-white/20"} ${value ? "text-white" : "text-white/40"} focus-visible:border-gold`
                  : `${open ? "border-copper" : "border-zinc-300"} ${value ? "text-zinc-900" : "text-zinc-400"} focus-visible:border-copper`
              }`
        }`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 transition-transform duration-500 ease-luxe ${open ? "rotate-180" : ""} ${
            dark ? "text-gold" : "text-copper"
          }`}
        />
      </button>

      <ul
        id={listId}
        role="listbox"
        data-lenis-prevent
        className={`absolute inset-x-0 top-full z-30 mt-2 max-h-64 origin-top overflow-auto border p-1.5 shadow-2xl transition-all duration-300 ease-luxe ${
          variant === "box" ? "rounded-none" : "rounded-[20px]"
        } ${
          dark ? "border-gold/30 bg-ink-deep" : "border-copper/20 bg-white"
        } ${open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0"}`}
      >
        {options.map((o, i) => {
          const selected = o === value;
          return (
            <li
              key={o}
              role="option"
              aria-selected={selected}
              onMouseEnter={() => setHi(i)}
              onClick={() => choose(o)}
              style={{ transitionDelay: open ? `${i * 25}ms` : "0ms" }}
              className={`flex cursor-pointer items-center justify-between ${
                variant === "box" ? "rounded-none" : "rounded-xl"
              } px-4 py-2.5 text-sm transition-all duration-200 ${
                open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
              } ${
                hi === i
                  ? dark
                    ? "bg-gold/15 pl-5 text-gold"
                    : "bg-copper/10 pl-5 text-copper"
                  : dark
                    ? "text-white/80"
                    : "text-zinc-700"
              } ${selected ? "font-semibold" : ""}`}
            >
              {o}
              {selected && <Check size={15} className={dark ? "text-gold" : "text-copper"} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
