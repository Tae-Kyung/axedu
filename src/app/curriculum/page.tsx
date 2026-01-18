'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Filter } from 'lucide-react'
import { courses, tracks } from '@/data/courses'
import CourseCard from '@/components/curriculum/CourseCard'
import CourseFilter from '@/components/curriculum/CourseFilter'

export default function CurriculumPage() {
  const [selectedTrack, setSelectedTrack] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const trackMatch = selectedTrack === 'all' || course.track === selectedTrack
      const difficultyMatch = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty
      return trackMatch && difficultyMatch
    })
  }, [selectedTrack, selectedDifficulty])

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 via-primary to-navy-800 text-white py-16 md:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <BookOpen className="w-4 h-4 text-accent" />
              <span className="text-sm">교육 과정</span>
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              체계적인 <span className="gradient-text">커리큘럼</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
              입문부터 실전까지, 단계별로 설계된 교육 과정으로
              <br className="hidden md:block" />
              누구나 AI 크리에이터가 될 수 있습니다
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tracks Overview */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tracks.map((track, index) => (
              <motion.button
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => setSelectedTrack(track.id)}
                className={`p-4 rounded-xl text-left transition-all duration-300 ${
                  selectedTrack === track.id
                    ? 'bg-primary text-white shadow-lg scale-105'
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                <h3 className={`font-bold text-sm mb-1 ${
                  selectedTrack === track.id ? 'text-white' : 'text-text-primary'
                }`}>
                  {track.name.split(':')[0]}
                </h3>
                <p className={`text-xs ${
                  selectedTrack === track.id ? 'text-white/80' : 'text-text-secondary'
                }`}>
                  {track.name.split(':')[1]}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses List */}
      <section className="section">
        <div className="container-custom">
          {/* Filter Toggle (Mobile) */}
          <div className="md:hidden mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-text-secondary"
            >
              <Filter className="w-4 h-4" />
              <span>필터</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className={`md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
              <div className="sticky top-24 glass-card p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-secondary" />
                  필터
                </h3>
                <CourseFilter
                  selectedTrack={selectedTrack}
                  selectedDifficulty={selectedDifficulty}
                  onTrackChange={setSelectedTrack}
                  onDifficultyChange={setSelectedDifficulty}
                />
              </div>
            </aside>

            {/* Courses Grid */}
            <main className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-text-secondary">
                  총 <span className="font-bold text-primary">{filteredCourses.length}</span>개 과정
                </p>
                {(selectedTrack !== 'all' || selectedDifficulty !== 'all') && (
                  <button
                    onClick={() => {
                      setSelectedTrack('all')
                      setSelectedDifficulty('all')
                    }}
                    className="text-sm text-secondary hover:underline"
                  >
                    필터 초기화
                  </button>
                )}
              </div>

              {filteredCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {filteredCourses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <CourseCard course={course} index={index} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-text-secondary">해당 조건에 맞는 과정이 없습니다.</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* Recommended Paths */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">추천 학습 경로</h2>
            <p className="text-text-secondary">나에게 맞는 학습 경로를 찾아보세요</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '비전공자 / 초보자', path: 'Track 1 → Track 2 → Track 3 L1-2', color: 'from-blue-500 to-cyan-500' },
              { title: '중급자 / 개발 경험자', path: 'Track 3 L2-3 → Track 4 (COG)', color: 'from-purple-500 to-pink-500' },
              { title: '프로젝트 출시 희망', path: 'Track 3 L3-4 → Track 4 (N8N)', color: 'from-orange-500 to-red-500' },
              { title: '기업 재직자', path: 'Track 2 → Track 3 L1-2 → Track 4', color: 'from-emerald-500 to-green-600' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <div className={`h-1 w-12 bg-gradient-to-r ${item.color} rounded-full mb-4`} />
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.path}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
