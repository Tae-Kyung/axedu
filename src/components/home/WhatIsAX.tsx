'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Brain, Lightbulb, Rocket } from 'lucide-react'

const steps = [
  {
    icon: Brain,
    title: 'AI Literacy',
    subtitle: '이해',
    description: 'AI 기술의 원리와 가능성을 이해합니다',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Lightbulb,
    title: 'AI Capability',
    subtitle: '활용',
    description: 'AI 도구를 업무와 학습에 적용합니다',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Rocket,
    title: 'AI Creation',
    subtitle: '창조',
    description: 'AI와 함께 새로운 가치를 만들어냅니다',
    color: 'from-orange-500 to-red-500',
  },
]

export default function WhatIsAX() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section bg-gray-50" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About AX
          </span>
          <h2 className="section-title">
            <span className="gradient-text">AX</span>란 무엇인가요?
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            AX(AI Transformation)는 디지털 전환(DX)을 넘어
            <br className="hidden md:block" />
            AI를 핵심 동력으로 활용하는 혁신적 변화입니다
          </p>
        </motion.div>

        {/* DX to AX Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-16"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-300 mb-2">DX</div>
            <div className="text-sm text-gray-500">Digital Transformation</div>
            <div className="text-xs text-gray-400">디지털 도구 활용</div>
          </div>
          <ArrowRight className="w-8 h-8 text-secondary rotate-90 md:rotate-0" />
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">AX</div>
            <div className="text-sm text-primary font-medium">AI Transformation</div>
            <div className="text-xs text-gray-600">AI와 함께 창조</div>
          </div>
        </motion.div>

        {/* Vision Steps */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 to-gray-200 -translate-x-1/2 z-0" />
              )}

              <div className="glass-card p-6 md:p-8 hover-card relative z-10 h-full">
                {/* Step Number */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="text-xs text-text-secondary mb-1">{step.subtitle}</div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-secondary">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <blockquote className="text-xl md:text-2xl text-text-secondary italic max-w-3xl mx-auto">
            "AI를 소비하는 사용자에서
            <br className="hidden md:block" />
            <span className="text-primary font-semibold not-italic">창작하는 메이커</span>로"
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}
