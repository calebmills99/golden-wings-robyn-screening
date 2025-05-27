import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// GWIG-specific utility functions
export function gwigCn(...inputs: ClassValue[]) {
  // Adds default GWIG hover effects to any element
  return twMerge(clsx("gwig-hover transition-all duration-300", inputs))
}

// Create gradient text easily
export function gwigText(...inputs: ClassValue[]) {
  return twMerge(clsx("gwig-text-gradient font-bold", inputs))
}

// Apply slay mode to any element
export function slayCn(...inputs: ClassValue[]) {
  return twMerge(clsx("slay-mode golden-glow", inputs))
}

// Aviation-themed button styles
export function gwigButton(...inputs: ClassValue[]) {
  return twMerge(
    clsx(
      "gwig-gradient text-white font-bold py-2 px-6 rounded-full",
      "hover:scale-105 transition-all duration-300",
      "shadow-lg hover:shadow-2xl",
      inputs
    )
  )
}

// Card with golden accents
export function gwigCard(...inputs: ClassValue[]) {
  return twMerge(
    clsx(
      "bg-card rounded-xl p-6",
      "border-2 border-transparent hover:border-primary",
      "transition-all duration-300",
      "hover:gwig-shadow",
      inputs
    )
  )
}

// Cosmic container for special sections
export function cosmicContainer(...inputs: ClassValue[]) {
  return twMerge(
    clsx(
      "slaytonverse relative",
      "rounded-2xl overflow-hidden",
      "p-8 backdrop-blur-sm",
      inputs
    )
  )
}

// Badge with wig-snatching animations
export function gwigBadge(...inputs: ClassValue[]) {
  return twMerge(
    clsx(
      "inline-flex items-center px-3 py-1",
      "bg-primary/10 text-primary",
      "rounded-full text-sm font-semibold",
      "hover:wig-snatch cursor-pointer",
      inputs
    )
  )
}