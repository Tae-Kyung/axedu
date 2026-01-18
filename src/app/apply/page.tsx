'use client'

import { motion } from 'framer-motion'
import { FileText, HelpCircle, Building2, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: '수강료가 있나요?',
    answer: '대부분의 교육 과정은 무료로 제공됩니다. 일부 특별 프로그램의 경우 별도의 비용이 발생할 수 있으며, 이는 해당 과정 안내 시 명시됩니다.',
  },
  {
    question: '코딩을 전혀 몰라도 수강할 수 있나요?',
    answer: '네! Track 1과 Track 3 Level 1은 코딩 경험이 전혀 없는 분들을 위해 설계되었습니다. 자연어로 AI와 대화하며 소프트웨어를 만드는 방법을 배웁니다.',
  },
  {
    question: '수강 신청 후 취소가 가능한가요?',
    answer: '교육 시작 3일 전까지 취소가 가능합니다. 취소는 신청 시 사용한 이메일로 요청해주세요.',
  },
  {
    question: '수료증이 발급되나요?',
    answer: '네, 각 과정을 성공적으로 수료하시면 충북대학교 AX 교육센터 명의의 수료증이 발급됩니다.',
  },
  {
    question: '온라인으로도 수강할 수 있나요?',
    answer: '일부 과정은 온라인 또는 혼합(블렌디드) 형태로 제공됩니다. 각 과정 상세 페이지에서 수강 형태를 확인하실 수 있습니다.',
  },
]

export default function ApplyPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0)

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent to-green-600 text-white py-16 md:py-24">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <FileText className="w-4 h-4" />
              <span className="text-sm">수강 신청</span>
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              AI 크리에이터가 되는 여정,
              <br />
              <span className="text-white/90">지금 시작하세요</span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              아래 신청서를 작성하시면 담당자가 확인 후 안내 드립니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Google Form Embed */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="glass-card p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">수강 신청서</h2>

                {/* Google Form Placeholder */}
                <div className="bg-gray-100 rounded-xl p-8 text-center min-h-[600px] flex flex-col items-center justify-center">
                  <FileText className="w-16 h-16 text-gray-300 mb-4" />
                  <p className="text-text-secondary mb-4">
                    구글 폼이 여기에 임베드됩니다
                  </p>
                  <p className="text-sm text-gray-400 mb-6">
                    실제 구글 폼 URL을 설정하면 아래와 같이 표시됩니다
                  </p>

                  {/* Example iframe comment - uncomment and add real URL */}
                  {/*
                  <iframe
                    src="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true"
                    width="100%"
                    height="800"
                    frameBorder="0"
                    marginHeight={0}
                    marginWidth={0}
                    className="rounded-lg"
                  >
                    로딩중...
                  </iframe>
                  */}

                  <a
                    href="https://forms.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    구글 폼에서 신청하기
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Course Selection Guide */}
              <div className="glass-card p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-secondary" />
                  어떤 과정을 선택해야 할까요?
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">입문</span>
                    <span className="text-text-secondary">AI가 처음이라면 Track 1부터!</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary font-bold">활용</span>
                    <span className="text-text-secondary">업무에 AI를 적용하고 싶다면 Track 2</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">창조</span>
                    <span className="text-text-secondary">앱을 만들고 싶다면 Track 3</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold">심화</span>
                    <span className="text-text-secondary">전문가 레벨은 Track 4</span>
                  </li>
                </ul>
              </div>

              {/* Corporate Training */}
              <div className="glass-card p-6 bg-gradient-to-br from-primary/5 to-secondary/5">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  기업 맞춤형 교육
                </h3>
                <p className="text-sm text-text-secondary mb-4">
                  기업/기관 단체 교육이 필요하신가요?
                  맞춤형 커리큘럼으로 진행해 드립니다.
                </p>
                <a
                  href="mailto:ax-center@cbnu.ac.kr"
                  className="btn-secondary text-sm w-full justify-center"
                >
                  문의하기
                </a>
              </div>

              {/* Contact */}
              <div className="glass-card p-6">
                <h3 className="font-bold mb-4">문의처</h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>📧 ax-center@cbnu.ac.kr</li>
                  <li>📞 043-261-2000</li>
                  <li>📍 충북대학교 경영대학</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-gray-50">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">자주 묻는 질문</h2>
            <p className="text-text-secondary">궁금한 점이 있으신가요?</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-4 pb-4">
                    <p className="text-text-secondary text-sm border-t pt-4">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
