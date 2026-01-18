'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  GraduationCap,
  Briefcase,
  BookOpen,
  Quote,
  ArrowRight,
  Award,
  Globe,
  Users,
  Lightbulb,
} from 'lucide-react'

const academicBackground = [
  '충북대학교 경영정보학과 교수',
  '인공지능, 빅데이터, 양자컴퓨터 연구',
  '한국생명공학연구원 박사후연구원',
]

const industryExperience = [
  '웹케시 그룹 AX 프로젝트 수행',
  '펜테게이트 AI 전환 컨설팅',
  '한국소프트웨어 HRD센터장 역임',
]

const educationCareer = [
  '캄보디아 SW 전문가 양성',
  '성인 학습자 DX 직무전환 교육',
  '디지털 새싹 (초중고 AI 교육)',
  '고교학점제 AI 수업',
]

const highlights = [
  { icon: Users, number: '1,000+', label: '교육 수강생' },
  { icon: Globe, number: '5+', label: '국제 프로젝트' },
  { icon: Award, number: '10+', label: '년 교육 경력' },
  { icon: Lightbulb, number: '20+', label: '기업 컨설팅' },
]

export default function InstructorPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 via-primary to-navy-800 text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="glass-card-dark p-8 text-center">
                {/* Avatar */}
                <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-secondary to-pink-500 flex items-center justify-center mb-6">
                  <span className="text-7xl font-bold">김</span>
                </div>

                <h1 className="text-3xl font-bold mb-2">김태경 교수</h1>
                <p className="text-white/60 mb-2">충북대학교 경영정보학과</p>
                <p className="text-secondary font-medium mb-6">AX 교육센터장</p>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  {highlights.map((item) => (
                    <div key={item.label} className="text-center">
                      <item.icon className="w-5 h-5 mx-auto text-accent mb-1" />
                      <div className="text-xl font-bold">{item.number}</div>
                      <div className="text-xs text-white/50">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <GraduationCap className="w-4 h-4 text-accent" />
                <span className="text-sm">강사 소개</span>
              </span>

              <div className="relative mb-8">
                <Quote className="absolute -top-4 -left-4 w-16 h-16 text-secondary/20" />
                <blockquote className="text-2xl md:text-3xl font-bold leading-relaxed pl-8">
                  코드는 AI가 씁니다.
                  <br />
                  여러분은 &apos;무엇&apos;을 만들지만
                  <br />
                  <span className="gradient-text">꿈꾸십시오.</span>
                </blockquote>
              </div>

              <p className="text-white/70 text-lg leading-relaxed">
                과거에는 개발자가 되기 위해 수천 시간의 코딩 연습이 필요했습니다.
                하지만 &apos;바이브 코딩&apos;의 시대인 지금, 여러분에게 필요한 것은
                상상력과 AI를 지휘하는 리더십입니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Background Sections */}
      <section className="section">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Academic */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold mb-4">학문적 배경</h2>
              <ul className="space-y-3">
                {academicBackground.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Industry */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-pink-500 flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold mb-4">산업 경험</h2>
              <ul className="space-y-3">
                {industryExperience.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-green-600 flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold mb-4">교육 경력</h2>
              <ul className="space-y-3">
                {educationCareer.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Philosophy */}
      <section className="section bg-gray-50">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">교육 철학</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:p-12"
          >
            <Quote className="w-12 h-12 text-secondary/30 mb-6" />
            <blockquote className="text-xl md:text-2xl text-text-primary leading-relaxed mb-8">
              과거에는 개발자가 되기 위해 수천 시간의 코딩 연습이 필요했습니다.
              하지만 &apos;바이브 코딩&apos;의 시대인 지금, 여러분에게 필요한 것은
              <strong className="text-primary"> 상상력과 AI를 지휘하는 리더십</strong>입니다.
            </blockquote>
            <p className="text-text-secondary leading-relaxed">
              저는 여러분이 AI라는 강력한 동료와 함께 세상에 없던 가치를 만들어내도록 돕는 가이드가 되겠습니다.
              AX 교육센터에서는 단순히 도구를 가르치는 것이 아니라,
              AI 시대에 필요한 창의적 사고방식과 문제 해결 능력을 함께 키워나갑니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">김태경 교수와 함께 시작하세요</h2>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              검증된 교육 경험과 산업 노하우를 바탕으로 여러분의 AI 여정을 안내합니다
            </p>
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
