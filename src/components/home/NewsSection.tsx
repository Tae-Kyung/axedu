'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Calendar, Bell, ArrowRight, Clock } from 'lucide-react'

const notices = [
  {
    id: 1,
    title: '2026년 1학기 바이브 코딩 부트캠프 모집',
    date: '2026-01-15',
    isImportant: true,
    category: '모집',
  },
  {
    id: 2,
    title: 'AI 리터러시 특강 - ChatGPT 활용법',
    date: '2026-01-10',
    isImportant: false,
    category: '특강',
  },
  {
    id: 3,
    title: 'N8N 자동화 워크숍 참가자 모집',
    date: '2026-01-08',
    isImportant: false,
    category: '워크숍',
  },
]

const schedules = [
  {
    title: 'Track 3 Level 1: 바이브 코딩 베이직',
    date: '2026년 2월 5일',
    status: '모집중',
    color: 'bg-accent',
  },
  {
    title: 'Track 1: AI 첫걸음',
    date: '2026년 2월 12일',
    status: '모집중',
    color: 'bg-secondary',
  },
  {
    title: 'Track 3 Level 4: MVP 부트캠프',
    date: '2026년 3월 1-3일',
    status: '예정',
    color: 'bg-primary',
  },
]

export default function NewsSection() {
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
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent-700 text-sm font-medium mb-4">
            News & Schedule
          </span>
          <h2 className="section-title">
            <span className="gradient-text">최신 소식</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Notices */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold">공지사항</h3>
            </div>

            <div className="space-y-4">
              {notices.map((notice) => (
                <Link
                  key={notice.id}
                  href="/apply"
                  className="block glass-card p-4 hover-card group"
                >
                  <div className="flex items-start gap-3">
                    {/* Category Badge */}
                    <span className={`px-2 py-0.5 rounded text-xs font-medium flex-shrink-0 ${
                      notice.isImportant
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {notice.category}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-text-primary group-hover:text-primary transition-colors truncate">
                        {notice.title}
                      </h4>
                      <div className="flex items-center gap-1 mt-1 text-sm text-text-secondary">
                        <Calendar className="w-3.5 h-3.5" />
                        {notice.date}
                      </div>
                    </div>

                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/apply"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-700 font-medium mt-6 transition-colors"
            >
              전체 공지사항 보기
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-5 h-5 text-secondary" />
              <h3 className="text-xl font-bold">수강 일정</h3>
            </div>

            <div className="space-y-4">
              {schedules.map((schedule, index) => (
                <div
                  key={index}
                  className="glass-card p-4 hover-card"
                >
                  <div className="flex items-center gap-4">
                    {/* Date Indicator */}
                    <div className={`w-1 h-12 ${schedule.color} rounded-full flex-shrink-0`} />

                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary">
                        {schedule.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-text-secondary">
                          {schedule.date}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          schedule.status === '모집중'
                            ? 'bg-accent/10 text-accent-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {schedule.status}
                        </span>
                      </div>
                    </div>

                    <Link
                      href="/apply"
                      className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      신청
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/apply"
              className="inline-flex items-center gap-2 text-secondary hover:text-secondary-700 font-medium mt-6 transition-colors"
            >
              수강 신청하기
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
