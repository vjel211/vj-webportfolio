import {
  AcademicCapIcon,
  BellAlertIcon,
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  CheckBadgeIcon,
  CloudIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CpuChipIcon,
  PresentationChartLineIcon,
  ServerStackIcon,
  SparklesIcon,
  TrophyIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import type { IconName } from '../constants';

/** The site's single icon set (Heroicons, outline). Data refers to icons by name. */
const icons: Record<IconName, typeof CloudIcon> = {
  agent: SparklesIcon,
  ai: CpuChipIcon,
  award: TrophyIcon,
  badge: CheckBadgeIcon,
  cloud: CloudIcon,
  code: CodeBracketIcon,
  dashboard: PresentationChartLineIcon,
  duplicate: DocumentDuplicateIcon,
  education: AcademicCapIcon,
  escalation: BellAlertIcon,
  platform: ServerStackIcon,
  support: WrenchScrewdriverIcon,
  survey: ClipboardDocumentCheckIcon,
  terminal: CommandLineIcon,
};

interface IconProps {
  name: IconName;
  className?: string;
}

/** Decorative icon in a small bordered tile; hidden from assistive technology. */
export const IconTile = ({ name, className = '' }: IconProps) => {
  const Glyph = icons[name];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary/20 bg-secondary/5 text-secondary ${className}`}
    >
      <Glyph className="h-5 w-5" />
    </span>
  );
};

/** Bare decorative icon. */
const Icon = ({ name, className = 'h-5 w-5' }: IconProps) => {
  const Glyph = icons[name];
  return <Glyph aria-hidden="true" className={className} />;
};

export default Icon;
