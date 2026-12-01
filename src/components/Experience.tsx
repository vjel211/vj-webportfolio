import { formatPeriod } from '../utils/dates';
import { experiences } from '../constants';
import TechGridBackground from './TechGridBackground';

const Experience = () => (
  <section
    id="experience"
    tabIndex={-1}
    aria-labelledby="experience-heading"
    className="relative overflow-hidden bg-primary py-16 sm:py-20"
  >
    <TechGridBackground />

    <div className="container-page relative z-10">
      <div className="reveal mb-12 text-center">
        <h2 id="experience-heading" className="section-title">
          Professional Experience
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-textSecondary">
          A journey through enterprise IT support and cloud platform specialization
        </p>
      </div>

      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-6 top-0 hidden w-0.5 bg-gradient-to-b from-secondary via-secondary/50 to-transparent md:block"
        />

        <div className="space-y-8 md:pl-12">
          {experiences.map(exp => (
            <article key={`${exp.company}-${exp.position}`} className="reveal relative">
              <div
                aria-hidden="true"
                className="absolute -left-12 top-8 z-10 hidden h-4 w-4 rounded-full border-4 border-primary bg-secondary shadow-lg shadow-secondary/50 md:block"
              />

              <div className="glass-card card-hover group relative overflow-hidden rounded-lg border-l-4 border-secondary/30 p-6 hover:border-secondary">
                <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="gradient-text mb-1 text-xl font-bold">{exp.position}</h3>
                    <p className="mb-2 text-lg font-semibold text-secondary">{exp.company}</p>
                  </div>
                  <div className="flex flex-col items-start gap-1 md:items-end">
                    <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 font-mono text-sm text-textSecondary">
                      {formatPeriod(exp.startDate, exp.endDate)}
                    </span>
                    <span className="text-sm text-textSecondary">{exp.location}</span>
                  </div>
                </div>

                <ul className="mt-4 list-none space-y-2.5">
                  {exp.responsibilities.map(resp => (
                    <li key={resp} className="flex items-start gap-3 text-textSecondary">
                      <span aria-hidden="true" className="mt-1 flex-shrink-0 text-secondary">
                        ▹
                      </span>
                      <span className="flex-1 leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>

                {exp.techStack.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-secondary/10 pt-4">
                    {exp.techStack.map(tech => (
                      <span
                        key={tech}
                        className="rounded border border-secondary/10 bg-secondary/5 px-2 py-0.5 font-mono text-xs text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
