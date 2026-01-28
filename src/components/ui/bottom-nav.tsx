"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Refrigerator, Plus, ChefHat, User } from "lucide-react"
import { cn } from "@/lib/utils"

export function BottomNav() {
    const pathname = usePathname()

    const navItems = [
        { href: "/dashboard", icon: Home, label: "홈" },
        { href: "/inventory", icon: Refrigerator, label: "냉장고" },
        { href: "/add", icon: Plus, label: "추가", isFab: true },
        { href: "/recipes", icon: ChefHat, label: "레시피" },
        { href: "/profile", icon: User, label: "MY" },
    ]

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border pb-safe pt-2 px-6 h-20 max-w-md mx-auto z-50">
            <div className="flex justify-between items-center h-full pb-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href

                    if (item.isFab) {
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="relative -top-5"
                            >
                                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/30 hover:scale-105 transition-transform">
                                    <item.icon size={28} />
                                </div>
                            </Link>
                        )
                    }

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 w-12 transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
