import { CpuChipIcon, PresentationChartLineIcon } from '@heroicons/react/24/outline';
import type { ProjectIcon } from '../constants';

const iconMap: Record<ProjectIcon, typeof CpuChipIcon> = {
  ai: CpuChipIcon,
  dashboard: PresentationChartLineIcon,
};

const sizeClasses = {
  sm: 'w-8 h-8 p-1.5',
  md: 'w-12 h-12 p-2.5',
  lg: 'w-16 h-16 p-3.5',
  xl: 'w-20 h-20 p-5',
};

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10',
};

interface GlassIconProps {
  name: ProjectIcon;
  size?: keyof typeof sizeClasses;
  className?: string;
}

const GlassIcon = ({ name, size = 'md', className = '' }: GlassIconProps) => {
  const Icon = iconMap[name];
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-primary/80 shadow-xl">
        <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-br from-white/[0.05] to-transparent" />
        <div className={`${sizeClasses[size]} relative z-10`}>
          <Icon className={`${iconSizes[size]} text-secondary`} />
        </div>
      </div>
    </div>
  );
};

export default GlassIcon;
