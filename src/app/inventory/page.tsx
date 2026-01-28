"use client"

import { useState } from "react"
import { Search, Plus, Filter } from "lucide-react"
import { BottomNav } from "@/components/ui/bottom-nav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export default function InventoryPage() {
    const [filter, setFilter] = useState("전체")

    const items = [
        { id: 1, name: "우유", dDay: "D-2", quantity: "1개", category: "냉장", status: "danger" },
        { id: 2, name: "두부", dDay: "D-3", quantity: "2모", category: "냉장", status: "danger" },
        { id: 3, name: "계란", dDay: "D-7", quantity: "10구", category: "냉장", status: "warning" },
        { id: 4, name: "양파", dDay: "D-10", quantity: "3개", category: "실온", status: "safe" },
        { id: 5, name: "돼지고기", dDay: "D-15", quantity: "600g", category: "냉동", status: "safe" },
        { id: 6, name: "김치", dDay: "D-30", quantity: "1통", category: "냉장", status: "safe" },
    ]

    return (
        <main className="min-h-screen bg-background pb-28">
            {/* Header */}
            <header className="px-6 py-4 bg-background sticky top-0 z-10 border-b border-border/40 backdrop-blur-md">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-xl font-bold">나의 냉장고</h1>
                    <Button variant="ghost" size="icon">
                        <Filter size={20} />
                    </Button>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input placeholder="식재료 검색" className="pl-9 bg-surface border-none" />
                </div>
            </header>

            {/* Filter Tabs */}
            <div className="px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar">
                {["전체", "유통기한임박", "냉장", "냉동", "실온"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={cn(
                            "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                            filter === tab
                                ? "bg-primary text-white"
                                : "bg-surface text-muted-foreground hover:bg-muted"
                        )}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* List */}
            <div className="px-6">
                {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-5 border-b border-border last:border-0">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-xl">
                                {/* Emoji fallback/replacement logic or icon */}
                                {/* Since "No Emojis", we use a generic icon or circle color */}
                                <div className="w-4 h-4 rounded-full bg-green-200" />
                            </div>
                            <div>
                                <p className="font-medium text-[15px]">{item.name}</p>
                                <p className="text-xs text-muted-foreground">{item.quantity} · {item.category}</p>
                            </div>
                        </div>

                        <span className={cn(
                            "text-xs font-bold px-2 py-1 rounded bg-opacity-10",
                            item.status === "danger" && "text-danger bg-danger",
                            item.status === "warning" && "text-secondary bg-secondary",
                            item.status === "safe" && "text-muted-foreground bg-gray-500"
                        )}>
                            {item.dDay}
                        </span>
                    </div>
                ))}

                {/* Empty State visual if needed, but list is populated for demo */}
            </div>

            <BottomNav />
        </main>
    )
}
