import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: '충북대학교 AX 교육센터 | 바이브 코딩으로 AI 시대를 선도하다',
  description: '코딩 몰라도 개발자? 바이브 코딩으로 3일 만에 내 앱 런칭하기. 충북대학교 AX 교육센터에서 AI와 함께하는 창작의 시대를 경험하세요.',
  keywords: ['바이브 코딩', 'AI 교육', '비전공자 코딩', '충북대 AX센터', '노코드 개발', 'Claude Code', 'Cursor AI'],
  authors: [{ name: '충북대학교 AX 교육센터' }],
  openGraph: {
    title: '충북대학교 AX 교육센터',
    description: '바이브 코딩으로 AI 시대를 선도하다',
    type: 'website',
    locale: 'ko_KR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
