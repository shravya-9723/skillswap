import {
  Camera,
  Code2,
  FileText,
  Film,
  LayoutTemplate,
  Mic,
  Palette,
  Terminal,
  TrendingUp,
} from 'lucide-react'
import type { SkillIconName } from '../data/skills'

interface SkillIconProps {
  name: SkillIconName
  className?: string
  strokeWidth?: number
}

export function SkillIcon({
  name,
  className = 'h-5 w-5',
  strokeWidth = 1.9,
}: SkillIconProps) {
  switch (name) {
    case 'code':
      return <Code2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'layout':
      return <LayoutTemplate className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'palette':
      return <Palette className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'mic':
      return <Mic className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'film':
      return <Film className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'terminal':
      return <Terminal className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'camera':
      return <Camera className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'trending':
      return <TrendingUp className={className} strokeWidth={strokeWidth} aria-hidden="true" />
    case 'file-text':
      return <FileText className={className} strokeWidth={strokeWidth} aria-hidden="true" />
  }
}
