'use client'

import { cn } from '@/lib/utils'

interface CourseFilterProps {
  selectedTrack: string
  selectedDifficulty: string
  onTrackChange: (track: string) => void
  onDifficultyChange: (difficulty: string) => void
}

const trackFilters = [
  { id: 'all', label: '전체' },
  { id: 'track1', label: 'Track 1: 입문' },
  { id: 'track2', label: 'Track 2: 활용' },
  { id: 'track3', label: 'Track 3: 바이브 코딩' },
  { id: 'track4', label: 'Track 4: 심화' },
]

const difficultyFilters = [
  { id: 'all', label: '전체' },
  { id: '입문', label: '입문' },
  { id: '중급', label: '중급' },
  { id: '고급', label: '고급' },
]

export default function CourseFilter({
  selectedTrack,
  selectedDifficulty,
  onTrackChange,
  onDifficultyChange,
}: CourseFilterProps) {
  return (
    <div className="space-y-4">
      {/* Track Filter */}
      <div>
        <label className="text-sm font-medium text-text-secondary mb-2 block">
          트랙별
        </label>
        <div className="flex flex-wrap gap-2">
          {trackFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => onTrackChange(filter.id)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                selectedTrack === filter.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div>
        <label className="text-sm font-medium text-text-secondary mb-2 block">
          난이도별
        </label>
        <div className="flex flex-wrap gap-2">
          {difficultyFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => onDifficultyChange(filter.id)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                selectedDifficulty === filter.id
                  ? 'bg-secondary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
