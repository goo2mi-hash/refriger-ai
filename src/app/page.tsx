"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Camera, Bell, ChefHat, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <main className="flex flex-col min-h-screen pb-24 bg-background overflow-hidden relative">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
            <Camera size={18} />
          </div>
          <span className="font-bold text-lg tracking-tight">냉파고수</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 pt-10 pb-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full aspect-square max-w-[320px] mb-8"
        >
          {/* Gradient Blob for premium feel */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-100 rounded-full blur-3xl opacity-50 -z-10" />

          <Image
            src="/hero.png"
            alt="Smartphone scanning refrigerator"
            fill
            className="object-contain drop-shadow-2xl"
            priority
          />
        </motion.div>

        <motion.h1
          variants={fadeIn}
          initial="initial"
          animate="animate"
          className="text-3xl font-bold leading-tight text-foreground mb-3"
        >
          냉장고 파먹기,<br />
          <span className="text-primary">AI로 3초 만에</span>
        </motion.h1>

        <motion.p
          variants={fadeIn}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg leading-relaxed"
        >
          냉장고 사진 한 장으로 시작하는<br />
          미니멀 키친 라이프
        </motion.p>
      </section>

      {/* Features Section */}
      <motion.section
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        className="px-6 py-10 space-y-12"
      >
        <div className="flex items-start gap-5">
          <div className="bg-green-50 p-3 rounded-2xl flex-shrink-0 text-primary">
            <Camera size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">식재료 자동 인식</h3>
            <p className="text-muted-foreground leading-relaxed">
              영수증이나 냉장고 내부를 찍기만 하세요.<br />AI가 자동으로 정리해드립니다.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-5">
          <div className="bg-orange-50 p-3 rounded-2xl flex-shrink-0 text-secondary">
            <Bell size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">유통기한 알림</h3>
            <p className="text-muted-foreground leading-relaxed">
              깜빡하기 쉬운 소비기한,<br />놓치지 않게 미리 알려드려요.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-5">
          <div className="bg-blue-50 p-3 rounded-2xl flex-shrink-0 text-blue-500">
            <ChefHat size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">맞춤 레시피 추천</h3>
            <p className="text-muted-foreground leading-relaxed">
              지금 있는 재료로 만들 수 있는<br />최적의 요리를 추천받으세요.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Stat Section (Social Proof) */}
      <section className="px-6 py-8 mt-4 mb-20">
        <div className="py-6 border-t border-b border-border text-center">
          <p className="text-sm text-muted-foreground mb-1">사용자들이 절약한 식재료 비용</p>
          <p className="text-2xl font-bold text-foreground">₩12,500,000+</p>
        </div>
      </section>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent z-50 max-w-md mx-auto">
        <Link href="/onboarding">
          <Button size="lg" className="w-full text-lg h-14 shadow-lg shadow-primary/20 animate-pulse hover:animate-none">
            3초 만에 시작하기
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>
    </main>
  )
}
