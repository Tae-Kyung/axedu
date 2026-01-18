import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { courses, getCourseBySlug, getRelatedCourses } from '@/data/courses'
import CourseDetailClient from './CourseDetailClient'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    return {
      title: '과정을 찾을 수 없습니다',
    }
  }

  return {
    title: `${course.title} | AX 교육센터`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
    },
  }
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  const relatedCourses = getRelatedCourses(course.relatedCourses)

  return <CourseDetailClient course={course} relatedCourses={relatedCourses} />
}
