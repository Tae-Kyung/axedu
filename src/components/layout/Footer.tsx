import Link from 'next/link'
import { GraduationCap, Mail, Phone, MapPin, Github, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg">AX 교육센터</span>
                <span className="text-xs text-gray-400 block -mt-1">충북대학교</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              바이브 코딩을 선도하는 대한민국 최초의 AX 전문 교육 기관.
              AI를 소비하는 사용자에서 창작하는 메이커로.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">바로가기</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  센터 소개
                </Link>
              </li>
              <li>
                <Link href="/curriculum" className="text-gray-400 hover:text-white transition-colors">
                  교육 과정
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-gray-400 hover:text-white transition-colors">
                  수강 신청
                </Link>
              </li>
              <li>
                <Link href="/instructor" className="text-gray-400 hover:text-white transition-colors">
                  강사 소개
                </Link>
              </li>
            </ul>
          </div>

          {/* Education Tracks */}
          <div>
            <h3 className="font-semibold text-lg mb-4">교육 트랙</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/curriculum#track1" className="text-gray-400 hover:text-white transition-colors">
                  Track 1: AI 리터러시
                </Link>
              </li>
              <li>
                <Link href="/curriculum#track2" className="text-gray-400 hover:text-white transition-colors">
                  Track 2: 업무 자동화
                </Link>
              </li>
              <li>
                <Link href="/curriculum#track3" className="text-gray-400 hover:text-white transition-colors">
                  Track 3: 바이브 코딩
                </Link>
              </li>
              <li>
                <Link href="/curriculum#track4" className="text-gray-400 hover:text-white transition-colors">
                  Track 4: 기술 심화
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">연락처</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  충청북도 청주시 서원구 충대로 1<br />
                  충북대학교 경영대학
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:ax-center@cbnu.ac.kr" className="text-gray-400 hover:text-white transition-colors text-sm">
                  ax-center@cbnu.ac.kr
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+82-43-261-2000" className="text-gray-400 hover:text-white transition-colors text-sm">
                  043-261-2000
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 충북대학교 AX 교육센터. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              이 사이트는 바이브 코딩으로 제작되었습니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
