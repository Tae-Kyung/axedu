'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Clock,
  Star,
  Users,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Calendar,
  MapPin,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'
import * as Icons from 'lucide-react'
import { Course } from '@/data/courses'
import { cn } from '@/lib/utils'
import CourseCard from '@/components/curriculum/CourseCard'

interface CourseDetailClientProps {
  course: Course
  relatedCourses: Course[]
}

export default function CourseDetailClient({ course, relatedCourses }: CourseDetailClientProps) {
  const [expandedSections, setExpandedSections] = useState<number[]>([0])

  const toggleSection = (index: number) => {
    setExpandedSections((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    )
  }

  // Dynamic icon
  const iconName = course.icon.charAt(0).toUpperCase() + course.icon.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase())
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName] || Icons.BookOpen

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className={cn(
        'py-12 md:py-20 bg-gradient-to-br',
        course.color.includes('from-') ? course.color : 'from-primary to-secondary'
      )}>
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/curriculum" className="hover:text-white transition-colors">Curriculum</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{course.trackName}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Main Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <div>
                  <span className="text-sm text-white/80">{course.trackName}</span>
                  {course.level && (
                    <span className="ml-2 px-2 py-0.5 bg-white/20 rounded text-xs text-white">
                      Level {course.level}
                    </span>
                  )}
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                {course.title}
              </h1>

              <p className="text-lg text-white/80 mb-6">
                {course.longDescription}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-white/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-4 h-4',
                        i < course.difficultyStars
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-white/30 text-white/30'
                      )}
                    />
                  ))}
                  <span className="ml-2">{course.difficulty}</span>
                </div>
                {course.schedule && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>{course.schedule.format}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card-dark p-6 text-white"
            >
              <div className="text-3xl font-bold mb-2">
                {course.price || '무료'}
              </div>
              <p className="text-white/60 text-sm mb-6">수강료</p>

              {course.schedule?.nextDate && (
                <div className="flex items-center gap-2 mb-4 text-sm">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span>다음 개강: {course.schedule.nextDate}</span>
                </div>
              )}

              <a
                href={course.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 bg-accent text-white text-center font-bold rounded-xl hover:bg-accent-600 transition-colors mb-4"
              >
                수강 신청하기
                <ExternalLink className="w-4 h-4 inline ml-2" />
              </a>

              <p className="text-xs text-white/50 text-center">
                구글 폼으로 이동합니다
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Learning Objectives */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                  학습 목표
                </h2>
                <ul className="space-y-3">
                  {course.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-accent">{index + 1}</span>
                      </div>
                      <span className="text-text-secondary">{objective}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Target Audience */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-secondary" />
                  이런 분들께 추천합니다
                </h2>
                <ul className="space-y-2">
                  {course.targetAudience.map((audience, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <ChevronRight className="w-4 h-4 text-secondary" />
                      <span className="text-text-secondary">{audience}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Syllabus */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold mb-6">상세 커리큘럼</h2>
                <div className="space-y-4">
                  {course.syllabus.map((section, index) => (
                    <div
                      key={index}
                      className="glass-card overflow-hidden"
                    >
                      <button
                        onClick={() => toggleSection(index)}
                        className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                            {index + 1}
                          </span>
                          <span className="font-semibold">{section.title}</span>
                        </div>
                        {expandedSections.includes(index) ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>

                      {expandedSections.includes(index) && (
                        <div className="px-4 pb-4 border-t border-gray-100">
                          <ul className="mt-4 space-y-2">
                            {section.contents.map((content, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                                <span className="text-secondary">•</span>
                                {content}
                              </li>
                            ))}
                          </ul>

                          {section.projects && section.projects.length > 0 && (
                            <div className="mt-4 p-3 bg-accent/5 rounded-lg">
                              <span className="text-xs font-semibold text-accent-700 uppercase">실습 프로젝트</span>
                              <ul className="mt-2 space-y-1">
                                {section.projects.map((project, i) => (
                                  <li key={i} className="text-sm text-text-secondary">
                                    🎯 {project}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* FAQ */}
              {course.faqs.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-2xl font-bold mb-6">자주 묻는 질문</h2>
                  <div className="space-y-4">
                    {course.faqs.map((faq, index) => (
                      <div key={index} className="glass-card p-4">
                        <h4 className="font-semibold text-primary mb-2">Q. {faq.question}</h4>
                        <p className="text-text-secondary text-sm">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Tools */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card p-6"
              >
                <h3 className="font-bold mb-4">사용 도구</h3>
                <div className="flex flex-wrap gap-2">
                  {course.tools.map((tool) => (
                    <span
                      key={tool.name}
                      className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-medium"
                    >
                      {tool.name}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Prerequisites */}
              {course.prerequisites && course.prerequisites.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="glass-card p-6"
                >
                  <h3 className="font-bold mb-4">선수 과정</h3>
                  <ul className="space-y-2">
                    {course.prerequisites.map((prereq) => (
                      <li key={prereq}>
                        <Link
                          href={`/curriculum/${prereq}`}
                          className="text-primary hover:underline text-sm"
                        >
                          → {prereq}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Sticky CTA (Mobile) */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg z-40">
                <a
                  href={course.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 bg-accent text-white text-center font-bold rounded-xl"
                >
                  수강 신청하기
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <section className="section bg-gray-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-8 text-center">
                이런 과정도 있어요
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedCourses.slice(0, 3).map((relatedCourse) => (
                  <CourseCard key={relatedCourse.id} course={relatedCourse} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  )
}
