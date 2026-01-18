'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Sparkles, Zap, Code, Cpu, ArrowRight } from 'lucide-react'
import { tracks } from '@/data/courses'

const trackIcons = {
  track1: Sparkles,
  track2: Zap,
  track3: Code,
  track4: Cpu,
}

const trackColors = {
  track1: 'from-blue-500 to-cyan-500',
  track2: 'from-purple-500 to-pink-500',
  track3: 'from-secondary to-pink-500',
  track4: 'from-emerald-500 to-green-600',
}

export default function ProgramsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Curriculum
          </span>
          <h2 className="section-title">
            체계적인 <span className="gradient-text">교육 트랙</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            입문부터 실전까지, 단계별로 설계된 커리큘럼으로
            <br className="hidden md:block" />
            누구나 AI 크리에이터가 될 수 있습니다
          </p>
        </motion.div>

        {/* Tracks Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tracks.map((track, index) => {
            const Icon = trackIcons[track.id as keyof typeof trackIcons]
            const colorClass = trackColors[track.id as keyof typeof trackColors]

            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              >
                <Link href={`/curriculum#${track.id}`} className="block group">
                  <div className="glass-card p-6 md:p-8 hover-card h-full border border-transparent hover:border-secondary/30 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                          {track.name}
                        </h3>
                        <p className="text-text-secondary text-sm leading-relaxed">
                          {track.description}
                        </p>

                        {/* Arrow */}
                        <div className="flex items-center gap-2 mt-4 text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-sm font-medium">자세히 보기</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/curriculum"
            className="btn-primary"
          >
            전체 커리큘럼 보기
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
