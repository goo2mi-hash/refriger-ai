"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, User, Users, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function OnboardingPage() {
    const [step, setStep] = useState(1)
    const [familySize, setFamilySize] = useState<string | null>(null)
    const [allergies, setAllergies] = useState<string[]>([])

    const totalSteps = 2

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1)
        } else {
            // Navigate to Home (Dashboard) - in a real app, save data here
            window.location.href = "/dashboard"
        }
    }

    const toggleAllergy = (allergy: string) => {
        if (allergies.includes(allergy)) {
            setAllergies(allergies.filter((a) => a !== allergy))
        } else {
            setAllergies([...allergies, allergy])
        }
    }

    return (
        <main className="min-h-screen bg-background flex flex-col px-6 py-8">
            {/* Header / Progress */}
            <div className="flex items-center justify-between mb-8">
                {step > 1 ? (
                    <button onClick={() => setStep(step - 1)} className="p-2 -ml-2 text-muted-foreground">
                        <ChevronLeft />
                    </button>
                ) : (
                    <div className="w-10" /> // Spacer
                )}

                <div className="flex gap-2">
                    {[1, 2].map((i) => (
                        <div
                            key={i}
                            className={cn(
                                "w-2 h-2 rounded-full transition-colors",
                                step >= i ? "bg-primary" : "bg-muted"
                            )}
                        />
                    ))}
                </div>

                <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
                    건너뛰기
                </Link>
            </div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col"
                    >
                        <h1 className="text-2xl font-bold mb-2">몇 명을 위한<br />요리를 하시나요?</h1>
                        <p className="text-muted-foreground mb-10">가족 구성원에 맞춰 양을 조절해드려요.</p>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: "1인", icon: User, value: "1" },
                                { label: "2인", icon: Users, value: "2" },
                                { label: "3인", icon: Users, value: "3" },
                                { label: "4인+", icon: Users, value: "4+" },
                            ].map((item) => (
                                <button
                                    key={item.value}
                                    onClick={() => setFamilySize(item.value)}
                                    className={cn(
                                        "flex flex-col items-center justify-center p-6 rounded-2xl border transition-all",
                                        familySize === item.value
                                            ? "border-primary bg-green-50 text-primary ring-1 ring-primary"
                                            : "border-border bg-surface hover:bg-muted"
                                    )}
                                >
                                    <item.icon size={32} className="mb-3 opacity-80" />
                                    <span className="font-medium text-lg">{item.label}</span>
                                </button>
                            ))}
                        </div>

                        <div className="mt-auto">
                            <Button
                                onClick={handleNext}
                                disabled={!familySize}
                                className="w-full text-lg h-14"
                            >
                                다음
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col"
                    >
                        <h1 className="text-2xl font-bold mb-2">못 먹는 재료가<br />있나요?</h1>
                        <p className="text-muted-foreground mb-10">알레르기가 있는 재료는 제외하고 추천해요.</p>

                        <div className="flex flex-wrap gap-3">
                            {[
                                "계란", "우유", "땅콩", "대두",
                                "밀", "갑각류", "생선", "견과류",
                                "복숭아", "돼지고기"
                            ].map((allergy) => (
                                <button
                                    key={allergy}
                                    onClick={() => toggleAllergy(allergy)}
                                    className={cn(
                                        "px-4 py-3 rounded-full border text-base transition-all",
                                        allergies.includes(allergy)
                                            ? "border-primary bg-primary text-white shadow-md shadow-green-200"
                                            : "border-border bg-surface hover:bg-muted text-foreground"
                                    )}
                                >
                                    {allergy}
                                </button>
                            ))}
                        </div>

                        <div className="mt-auto">
                            <Button
                                onClick={handleNext}
                                className="w-full text-lg h-14"
                            >
                                시작하기
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    )
}
