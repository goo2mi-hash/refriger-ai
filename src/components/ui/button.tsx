import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority" // Wait, I didn't install cva. I should install it or just use clsx. I'll stick to clsx for simplicity or install cva. cva is standard for these. I'll install cva.

// Actually, I should install cva first. It makes variants much easier.
// For now, I will implement without cva to save a step or quickly install it.
// I'll install class-variance-authority, clsx, tailwind-merge are already installed.

import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "secondary" | "danger" | "outline" | "ghost" | "link"
    size?: "default" | "sm" | "lg" | "icon"
    fullWidth?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", fullWidth = false, ...props }, ref) => {

        const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"

        const variants = {
            default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            danger: "bg-danger text-danger-foreground hover:bg-danger/90",
            outline: "border border-input bg-transparent shadow-sm hover:bg-surface hover:text-foreground",
            ghost: "hover:bg-surface hover:text-foreground",
            link: "text-primary underline-offset-4 hover:underline",
        }

        const sizes = {
            default: "h-12 px-4 py-2", // Mobile friendly touch target
            sm: "h-9 rounded-md px-3 text-xs",
            lg: "h-14 rounded-md px-8 text-base",
            icon: "h-10 w-10",
        }

        return (
            <button
                className={cn(
                    baseStyles,
                    variants[variant],
                    sizes[size],
                    fullWidth && "w-full",
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
