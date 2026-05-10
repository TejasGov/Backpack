"use client"
import React, { useState } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

// Neo-Brutalist Card
export function NeoCard({ 
  children, 
  className, 
  color = "bg-card", 
  noHover = false 
}: {
  children: React.ReactNode
  className?: string
  color?: string
  noHover?: boolean
}) {
  return (
    <div className={cn(
      "border-2 border-black transition-all",
      color,
      !noHover 
        ? "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:-translate-x-0.5" 
        : "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      className
    )}>
      {children}
    </div>
  )
}

// Neo-Brutalist Button
export function NeoButton({ 
  children, 
  onClick, 
  variant = "primary", 
  className, 
  icon: Icon,
  disabled = false,
  type = "button",
  isFun = false,
  ...props
}: {
  children?: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary" | "accent" | "danger" | "lime"
  className?: string
  icon?: React.ReactNode
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  isFun?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  const variants = {
    primary: "bg-black text-white hover:bg-zinc-800",
    secondary: "bg-white text-black hover:bg-zinc-50",
    accent: "bg-[#fdba74] text-black hover:bg-[#fb923c]",
    danger: "bg-[#fca5a5] text-black hover:bg-[#f87171]",
    lime: "bg-[#bef264] text-black hover:bg-[#a3e635]",
  }

  const ButtonContent = (
    <>
      {Icon}
      {children}
    </>
  )

  const buttonClasses = cn(
    "inline-flex items-center justify-center gap-2 px-4 py-2.5 font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed disabled:active:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:active:translate-x-0 disabled:active:translate-y-0",
    !isFun && "transition-all",
    variants[variant],
    className
  )

  if (isFun) {
    const emojis = ["🎉", "✨", "🎊", "🥳", "🎈", "⭐"]
    
    const getEmojiPath = (i: number) => ({
      x: (i % 2 === 0 ? 1 : -1) * (40 + (i * 15)),
      y: (i < 3 ? -1 : 1) * (40 + (i * 15)),
    })

    return (
      <div 
        className="relative inline-block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Confetti Emojis */}
        <div className="absolute inset-0 pointer-events-none overflow-visible z-50">
          {isHovered && emojis.map((emoji, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.5, x: 0, y: 0, rotate: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1.2, 
                x: getEmojiPath(i).x,
                y: getEmojiPath(i).y,
                rotate: i % 2 === 0 ? 45 : -45
              }}
              transition={{ 
                type: "tween",
                duration: 0.4, 
                delay: i * 0.05, 
                ease: "easeOut"
              }}
              className="absolute left-1/2 top-1/2 text-3xl -translate-x-1/2 -translate-y-1/2"
            >
              {emoji}
            </motion.span>
          ))}
        </div>
        
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={buttonClasses}
          style={{
            transform: isHovered ? "rotate(15deg) scale(1.05)" : "rotate(0deg) scale(1)",
            transition: "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)" // spring-like transition
          }}
          {...props}
        >
          {ButtonContent}
        </button>
      </div>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
      {...props}
    >
      {ButtonContent}
    </button>
  )
}

// Neo-Brutalist Checkbox
export function NeoCheckbox({ 
  checked, 
  onChange,
  className
}: {
  checked: boolean
  onChange: () => void
  className?: string
}) {
  return (
    <div
      onClick={onChange}
      className={cn(
        "w-6 h-6 border-2 border-black cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center transition-all flex-shrink-0",
        checked ? "bg-[#bef264]" : "bg-white hover:bg-gray-50",
        className
      )}
    >
      {checked && <Check className="w-4 h-4 text-black" strokeWidth={3} />}
    </div>
  )
}

// Neo-Brutalist Progress Bar
export function NeoProgressBar({ 
  progress, 
  color = "bg-black",
  className
}: {
  progress: number
  color?: string
  className?: string
}) {
  return (
    <div className={cn("w-full h-4 border-2 border-black bg-white p-[2px]", className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn("h-full", color)}
      />
    </div>
  )
}

// Neo-Brutalist Input
export function NeoInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full border-2 border-black px-4 font-mono text-sm focus:outline-none focus:bg-[#f0f9ff] placeholder:text-gray-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all bg-white",
        className
      )}
      {...props}
    />
  )
}

// Neo-Brutalist Badge/Tag
export function NeoBadge({ 
  children, 
  color = "bg-black",
  className
}: {
  children: React.ReactNode
  color?: string
  className?: string
}) {
  return (
    <span className={cn(
      "text-xs px-2 py-1 font-mono font-bold uppercase",
      color === "bg-black" ? "bg-black text-white" : `${color} text-black`,
      className
    )}>
      {children}
    </span>
  )
}

// Neo-Brutalist Section Header
export function NeoSectionHeader({ 
  children,
  shadowColor = "#bef264",
  className
}: {
  children: React.ReactNode
  shadowColor?: string
  className?: string
}) {
  return (
    <h2 
      className={cn(
        "text-xl font-black uppercase border-2 border-black bg-white inline-block px-3 py-1",
        className
      )}
      style={{ boxShadow: `6px 6px 0px 0px ${shadowColor}` }}
    >
      {children}
    </h2>
  )
}

// Neo-Brutalist Marquee/Ticker
export function NeoMarquee({ 
  children,
  className
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("border-b-2 border-black bg-[#fdba74] overflow-hidden whitespace-nowrap py-1", className)}>
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        className="flex gap-8 font-mono font-bold uppercase text-sm tracking-widest text-black"
      >
        {[...Array(10)].map((_, i) => (
          <span key={i}>{children}</span>
        ))}
      </motion.div>
    </div>
  )
}
