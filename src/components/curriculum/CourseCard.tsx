'use client'

import Link from 'next/link'
import { Clock, Star, ArrowRight } from 'lucide-react'
import * as Icons from 'lucide-react'
import { Course } from '@/data/courses'
import { cn } from '@/lib/utils'

interface CourseCardProps {
  course: Course
  index?: number
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  // Dynamic icon
  const iconName = course.icon.charAt(0).toUpperCase() + course.icon.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase())
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName] || Icons.BookOpen

  return (
    <Link href={`/curriculum/${course.slug}`} className="block group">
      <div className="glass-card h-full overflow-hidden hover-card border border-transparent hover:border-secondary/30 transition-all duration-300">
        {/* Header with gradient */}
        <div className={cn(
          'h-2 bg-gradient-to-r',
          course.color
        )} />

        <div className="p-6">
          {/* Track Badge & Level */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-text-secondary bg-gray-100 px-2 py-1 rounded">
              {course.trackName}
            </span>
            {course.level && (
              <span className="text-xs font-bold text-secondary">
                Level {course.level}
              </span>
            )}
          </div>

          {/* Icon & Title */}
          <div className="flex items-start gap-4 mb-4">
            <div className={cn(
              'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300',
              course.color
            )}>
              <IconComponent className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-text-primary group-hover:text-primary transition-colors line-clamp-2">
                {course.shortTitle}
              </h3>
              <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                {course.description}
              </p>
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-sm text-text-secondary">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'w-3.5 h-3.5',
                    i < course.difficultyStars
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-gray-200 text-gray-200'
                  )}
                />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="flex flex-wrap gap-2 mb-4">
            {course.tools.slice(0, 3).map((tool) => (
              <span
                key={tool.name}
                className="text-xs px-2 py-1 bg-gray-100 rounded-full text-text-secondary"
              >
                {tool.name}
              </span>
            ))}
            {course.tools.length > 3 && (
              <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-text-secondary">
                +{course.tools.length - 3}
              </span>
            )}
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-sm font-medium text-secondary group-hover:text-secondary-600 transition-colors">
              자세히 보기
            </span>
            <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}
