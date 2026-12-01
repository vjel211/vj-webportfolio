import { formatPeriod } from '../utils/dates';
import { experiences } from '../constants';
import SectionHeader from './SectionHeader';

// Roles from 2022 onward get full cards; earlier ones are summarised in a compact list.
const recent = experiences.filter(exp => exp.startDate >= '2022');
const earlier = experiences.filter(exp => exp.startDate < '2022');
const earliestYear = earlier.length ? Math.min(...earlier.map(exp => Number(exp.startDate.slice(0, 4)))) : undefined;
const latestEarlierYear = earlier.length
  ? Math.max(...earlier.map(exp => Number((exp.endDate ?? exp.startDate).slice(0, 4))))
  : undefined;

const Experience = () => (
  <section id="experience" tabIndex={-1} aria-labelledby="experience-heading" className="bg-tertiary py-16 sm:py-20">
    <div className="container-page">
      <SectionHeader
        id="experience-heading"
        eyebrow="03 · Experience"
        title="Professional experience"
        intro="From ATM field service to enterprise cloud platform support."
      />

      <div className="space-y-6">
        {recent.map(exp => (
          <article key={`${exp.company}-${exp.position}`} className="card reveal p-6 sm:p-8">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-textPrimary">{exp.position}</h3>
                <p className="mt-1 font-medium text-secondary">{exp.company}</p>
              </div>
              <div className="text-sm text-textSecondary md:text-right">
                <p className="font-mono">{formatPeriod(exp.startDate, exp.endDate)}</p>
                <p className="mt-1">{exp.location}</p>
              </div>
            </div>

            <ul className="mt-5 space-y-2">
              {exp.resumeBullets.map(item => (
                <li key={item} className="flex gap-3 leading-relaxed text-textSecondary">
                  <span aria-hidden="true" className="text-secondary">
                    ▹
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {exp.responsibilities.length > exp.resumeBullets.length && (
              <details className="group mt-4">
                <summary className="cursor-pointer text-sm text-secondary hover:underline">
                  Full responsibilities<span className="sr-only"> at {exp.company}</span>
                </summary>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-textSecondary">
                  {exp.responsibilities.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            )}

            <ul aria-label="Tools" className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {exp.techStack.map(tech => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {earlier.length > 0 && (
        <div className="reveal mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-textSecondary">
            Earlier roles ({earliestYear}–{latestEarlierYear})
          </h3>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {earlier.map(exp => (
              <li
                key={`${exp.company}-${exp.position}`}
                className="flex flex-col gap-1 py-4 md:flex-row md:justify-between md:gap-6"
              >
                <div>
                  <p className="font-medium text-textPrimary">
                    {exp.position} · <span className="text-secondary">{exp.company}</span>
                  </p>
                  <p className="mt-1 text-sm text-textSecondary">{exp.resumeBullets[0]}</p>
                </div>
                <p className="shrink-0 font-mono text-sm text-textSecondary">
                  {formatPeriod(exp.startDate, exp.endDate)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
);

export default Experience;
