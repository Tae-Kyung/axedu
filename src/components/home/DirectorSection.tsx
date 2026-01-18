'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Quote, ArrowRight } from 'lucide-react'

export default function DirectorSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section bg-gradient-to-br from-navy-900 via-primary to-navy-800 text-white" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-accent/30 rounded-3xl blur-2xl" />

              {/* Profile Card */}
              <div className="relative glass-card-dark p-8 rounded-3xl">
                {/* Placeholder for photo */}
                <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-secondary to-pink-500 flex items-center justify-center mb-6">
                  <span className="text-6xl font-bold">김</span>
                </div>

                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-1">김태경 교수</h3>
                  <p className="text-white/60 text-sm mb-4">충북대학교 경영정보학과</p>
                  <p className="text-secondary font-medium">AX 교육센터장</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">10+</div>
                    <div className="text-xs text-white/50">년 교육 경력</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">500+</div>
                    <div className="text-xs text-white/50">수강생</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-400">20+</div>
                    <div className="text-xs text-white/50">프로젝트</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
              센터장 인사말
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              AI와 함께하는
              <br />
              <span className="gradient-text">창작의 시대</span>를 열어갑니다
            </h2>

            <div className="relative mb-8">
              <Quote className="absolute -top-4 -left-4 w-12 h-12 text-secondary/30" />
              <blockquote className="text-lg text-white/80 leading-relaxed pl-8">
                과거에는 개발자가 되기 위해 수천 시간의 코딩 연습이 필요했습니다.
                하지만 &apos;바이브 코딩&apos;의 시대인 지금, 여러분에게 필요한 것은
                <strong className="text-white"> 상상력과 AI를 지휘하는 리더십</strong>입니다.
              </blockquote>
            </div>

            <p className="text-white/60 mb-8">
              저는 여러분이 AI라는 강력한 동료와 함께 세상에 없던 가치를 만들어내도록 돕는 가이드가 되겠습니다.
            </p>

            <Link
              href="/instructor"
              className="inline-flex items-center gap-2 text-secondary hover:text-secondary-400 font-medium transition-colors group"
            >
              자세히 보기
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
