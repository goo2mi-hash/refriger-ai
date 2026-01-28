"use client"

import { useState } from "react"
import { ArrowLeft, Clock, Flame, Users, Share2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function RecipeDetailClient({ id }: { id: string }) {
    // Mock data
    const [checkedIngredients, setCheckedIngredients] = useState<string[]>([])

    const toggleIngredient = (name: string) => {
        if (checkedIngredients.includes(name)) {
            setCheckedIngredients(checkedIngredients.filter(i => i !== name))
        } else {
            setCheckedIngredients([...checkedIngredients, name])
        }
    }

    return (
        <main className="min-h-screen bg-background pb-28">
            {/* Hero Image Area */}
            <div className="relative h-80 w-full bg-gray-200">
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
                    <Button variant="ghost" size="icon" className="bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 text-white" onClick={() => window.history.back()}>
                        <ArrowLeft />
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 text-white">
                            <Share2 size={20} />
                        </Button>
                        <Button variant="ghost" size="icon" className="bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 text-white">
                            <Heart size={20} />
                        </Button>
                    </div>
                </div>
                {/* Placeholder for real image */}
                <div className="w-full h-full bg-gradient-to-t from-black/60 to-transparent absolute bottom-0" />
                <div className="absolute bottom-6 left-6 text-white">
                    <h1 className="text-2xl font-bold mb-1">매콤한 김치볶음밥 ({id})</h1>
                    <p className="text-white/80 text-sm">한국인의 소울푸드, 실패없는 레시피</p>
                </div>
            </div>

            {/* Info Bar */}
            <div className="flex justify-around py-6 border-b border-border">
                <div className="flex flex-col items-center">
                    <Clock size={20} className="text-muted-foreground mb-1" />
                    <span className="text-sm font-medium">15분</span>
                </div>
                <div className="flex flex-col items-center">
                    <Flame size={20} className="text-muted-foreground mb-1" />
                    <span className="text-sm font-medium">쉬움</span>
                </div>
                <div className="flex flex-col items-center">
                    <Users size={20} className="text-muted-foreground mb-1" />
                    <span className="text-sm font-medium">1인분</span>
                </div>
            </div>

            {/* Ingredients */}
            <section className="px-6 py-8">
                <h2 className="text-lg font-bold mb-4">준비 재료</h2>
                <div className="space-y-3">
                    {[
                        { name: "밥", amount: "1공기", has: true },
                        { name: "김치", amount: "1컵", has: true },
                        { name: "대파", amount: "1/2대", has: true },
                        { name: "스팸", amount: "100g", has: false },
                    ].map((ing) => (
                        <div
                            key={ing.name}
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-surface cursor-pointer"
                            onClick={() => toggleIngredient(ing.name)}
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                    checkedIngredients.includes(ing.name) ? "bg-primary border-primary text-white" : "border-gray-300"
                                )}>
                                    {checkedIngredients.includes(ing.name) && <span className="text-xs">✓</span>}
                                </div>
                                <span className={cn(checkedIngredients.includes(ing.name) && "line-through text-muted-foreground")}>
                                    {ing.name}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">{ing.amount}</span>
                                {!ing.has && (
                                    <span className="text-[10px] font-bold text-danger px-2 py-0.5 bg-danger/10 rounded">부족</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                {!checkedIngredients.includes("스팸") && (
                    <div className="mt-4 p-4 bg-muted/50 rounded-xl flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">부족한 재료가 1개 있어요</span>
                        <Button size="sm" variant="outline" className="h-8 text-xs">구매하기</Button>
                    </div>
                )}
            </section>

            {/* Steps */}
            <section className="px-6 pb-8">
                <h2 className="text-lg font-bold mb-4">조리 순서</h2>
                <div className="space-y-8">
                    {[
                        { step: 1, text: "대파를 송송 썰어 식용유에 볶아 파기름을 냅니다." },
                        { step: 2, text: "김치와 스팸을 넣고 볶다가 설탕 1큰술을 넣어 신맛을 잡습니다." },
                        { step: 3, text: "밥을 넣고 볶은 뒤 참기름과 김가루로 마무리합니다." },
                    ].map((item) => (
                        <div key={item.step} className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                {item.step}
                            </div>
                            <div>
                                <p className="leading-relaxed text-foreground">{item.text}</p>
                                <div className="mt-3 aspect-video bg-gray-100 rounded-lg w-full" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Sticky CTA */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-background border-t border-border z-20 max-w-md mx-auto">
                <Button size="lg" className="w-full text-lg shadow-lg shadow-primary/20">
                    요리 시작하기
                </Button>
            </div>
        </main>
    )
}
