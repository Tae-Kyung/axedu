'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Lightbulb, Award, Users, Calendar, ArrowRight, Brain, Rocket, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const timeline = [
  { year: '2024', event: 'AX 교육센터 설립 준비' },
  { year: '2025', event: '바이브 코딩 부트캠프 1기 운영' },
  { year: '2025', event: 'AI 리터러시 특강 시리즈 시작' },
  { year: '2026', event: 'AX 교육센터 공식 출범' },
]

const achievements = [
  { number: '500+', label: '수강생', icon: Users },
  { number: '20+', label: '교육 프로그램', icon: Calendar },
  { number: '50+', label: '프로젝트 배포', icon: Rocket },
  { number: '95%', label: '만족도', icon: Award },
]

export default function AboutPage() {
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
              <Target className="w-4 h-4 text-accent" />
              <span className="text-sm">About AX</span>
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              충북대학교
              <br />
              <span className="gradient-text">AX 교육센터</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
              바이브 코딩을 선도하는 대한민국 최초의 AX 전문 교육 기관
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">미션</h2>
              <p className="text-text-secondary leading-relaxed">
                AX 교육센터는 AI 기술의 민주화를 통해 누구나 창작자가 될 수 있는 세상을 만들어갑니다.
                복잡한 코딩 없이도 아이디어를 현실로 만들 수 있도록, 체계적인 교육과 실전 경험을 제공합니다.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-pink-500 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">비전</h2>
              <p className="text-text-secondary leading-relaxed">
                &quot;From Consumer to Creator&quot; - AI를 소비하는 사용자에서 창작하는 메이커로.
                우리는 AI 시대의 새로운 창작 문화를 선도하며, 지역과 대학의 디지털 혁신을 이끌어갑니다.
              </p>
            </motion.div>
          </div>

          {/* Vision Journey */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-8">교육 철학</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              {[
                { icon: Brain, title: 'Literacy', subtitle: '이해', desc: 'AI 기술의 원리 파악' },
                { icon: Lightbulb, title: 'Capability', subtitle: '활용', desc: '실무에 AI 적용' },
                { icon: Rocket, title: 'Creation', subtitle: '창조', desc: '새로운 가치 창출' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  {index > 0 && (
                    <ArrowRight className="hidden md:block w-6 h-6 text-gray-300 absolute -left-12" />
                  )}
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <span className="text-sm text-secondary">{item.subtitle}</span>
                  <p className="text-sm text-text-secondary mt-2">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is AX */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">AX(AI Transformation)란?</h2>
            <p className="text-text-secondary">
              DX(Digital Transformation)를 넘어, AI를 핵심 동력으로 활용하는 혁신적 변화
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6"
            >
              <h3 className="text-xl font-bold mb-4 text-gray-400">DX (Digital Transformation)</h3>
              <ul className="space-y-3">
                {['디지털 도구 활용', '업무 프로세스 전산화', '데이터 디지털화', '온라인 서비스 도입'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 border-2 border-secondary/30 relative overflow-hidden"
            >
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-secondary text-white text-xs rounded">NEW</div>
              <h3 className="text-xl font-bold mb-4 text-primary">AX (AI Transformation)</h3>
              <ul className="space-y-3">
                {['AI 기반 의사결정', '자동화된 콘텐츠 생성', '자연어 인터페이스', '바이브 코딩으로 앱 개발'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-text-primary">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section bg-gradient-to-br from-navy-900 via-primary to-navy-800 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">주요 성과</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold mb-2">{item.number}</div>
                <div className="text-white/70">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">연혁</h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-6"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 relative z-10">
                    <span className="font-bold text-primary">{item.year}</span>
                  </div>
                  <div className="glass-card p-4 flex-1">
                    <p className="font-medium">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">함께 AI 시대를 열어갈 준비가 되셨나요?</h2>
            <p className="text-text-secondary mb-8">지금 바로 AX 교육센터와 함께 시작하세요</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/curriculum" className="btn-primary">
                커리큘럼 보기
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link href="/apply" className="btn-secondary">
                수강 신청하기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
