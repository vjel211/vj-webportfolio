import type { ReactNode } from 'react';

interface SectionHeaderProps {
  /** id of the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  /** Short mono label above the title, e.g. "02 · Work". */
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}

/** Left-aligned section heading used by every homepage section. */
const SectionHeader = ({ id, eyebrow, title, intro }: SectionHeaderProps) => (
  <header className="reveal mb-10 max-w-3xl">
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id} className="section-title">
      {title}
    </h2>
    {intro && <p className="mt-4 text-lg leading-relaxed text-textSecondary">{intro}</p>}
  </header>
);

export default SectionHeader;
