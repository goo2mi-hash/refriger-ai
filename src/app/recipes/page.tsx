"use client"

import Link from "next/link"
import { BottomNav } from "@/components/ui/bottom-nav"

export default function RecipeListPage() {
    return (
        <main className="min-h-screen bg-background pb-24 px-6 pt-6">
            <h1 className="text-xl font-bold mb-6">추천 레시피</h1>

            <div className="grid grid-cols-1 gap-6">
                {[1, 2, 3].map((i) => (
                    <Link key={i} href={`/recipes/${i}`} className="block group">
                        <div className="aspect-video w-full bg-gray-100 rounded-2xl mb-3 overflow-hidden">
                            <div className="w-full h-full bg-gray-200 group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <h3 className="font-bold text-lg">맛있는 김치볶음밥</h3>
                        <p className="text-sm text-muted-foreground">김치, 밥, 대파 · 15분</p>
                    </Link>
                ))}
            </div>

            <BottomNav />
        </main>
    )
}
