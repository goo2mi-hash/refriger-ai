"use client"

import { Bell, Snowflake, Flame, ThermometerSun, Cookie } from "lucide-react"
import { BottomNav } from "@/components/ui/bottom-nav"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
    return (
        <main className="min-h-screen bg-background pb-24">
            {/* Header */}
            <header className="px-6 py-6 flex justify-between items-center sticky top-0 bg-background/90 backdrop-blur z-10">
                <div>
                    <h1 className="text-xl font-bold">안녕하세요, 태규님! 👨‍🍳</h1>
                    <p className="text-sm text-muted-foreground">오늘도 냉장고를 파먹어봐요</p>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground relative">
                    <Bell size={24} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full" />
                </Button>
            </header>

            {/* Status Section (No Card) */}
            <section className="px-6 py-4">
                <div className="mb-2 flex justify-between items-end">
                    <span className="text-sm font-medium text-muted-foreground">나의 냉장고</span>
                    <span className="text-2xl font-bold text-primary">80%</span>
                </div>
                {/* Simple Progress Bar */}
                <div className="h-4 w-full bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[80%] rounded-full" />
                </div>
                <p className="mt-3 text-sm text-danger flex items-center gap-1.5 font-medium">
                    🚨 3일 내 소비 권장: 우유, 두부
                </p>
            </section>

            {/* Divider */}
            <div className="h-px bg-border mx-6 my-4" />

            {/* Categories */}
            <section className="px-6 py-2">
                <div className="flex justify-between">
                    {[
                        { label: "냉장", icon: Snowflake, color: "text-blue-500", bg: "bg-blue-50" },
                        { label: "냉동", icon: ThermometerSun, color: "text-cyan-500", bg: "bg-cyan-50" }, // ThermometerSun as metaphor for temp control or just Snowflake variant
                        { label: "실온", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
                        { label: "조미료", icon: Cookie, color: "text-purple-500", bg: "bg-purple-50" },
                    ].map((cat) => (
                        <button key={cat.label} className="flex flex-col items-center gap-2">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${cat.bg} ${cat.color}`}>
                                <cat.icon size={28} />
                            </div>
                            <span className="text-sm font-medium text-muted-foreground">{cat.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Divider */}
            <div className="h-2 bg-surface mt-6 mb-6" />

            {/* Recipe Recommendations */}
            <section className="pl-6">
                <div className="flex justify-between items-center pr-6 mb-4">
                    <h2 className="text-lg font-bold">지금 만들 수 있는 요리</h2>
                    <span className="text-sm text-primary">더보기</span>
                </div>

                {/* Horizontal Scroll Area */}
                <div className="flex gap-4 overflow-x-auto pb-6 pr-6 snap-x">
                    {[
                        { title: "김치볶음밥", match: 100, time: "15분", color: "bg-red-100" },
                        { title: "된장찌개", match: 95, time: "20분", color: "bg-amber-100" },
                        { title: "계란말이", match: 90, time: "10분", color: "bg-yellow-100" },
                    ].map((recipe) => (
                        <div key={recipe.title} className="min-w-[200px] snap-center">
                            <div className={`aspect-[4/3] w-full ${recipe.color} rounded-x overflow-hidden mb-3 relative rounded-2xl`}>
                                {/* Placeholder for image */}
                                <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur">
                                    {recipe.time}
                                </div>
                            </div>
                            <h3 className="font-bold text-base mb-1">{recipe.title}</h3>
                            <div className="flex gap-2 text-xs">
                                <span className="text-primary font-medium">{recipe.match}% 매칭</span>
                                <span className="text-muted-foreground">· 난이도 하</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <BottomNav />
        </main>
    )
}
