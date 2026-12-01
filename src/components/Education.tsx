import { education } from '../constants';

const Education = () => (
  <section
    id="education"
    tabIndex={-1}
    aria-labelledby="education-heading"
    className="relative overflow-hidden bg-tertiary py-16 sm:py-20"
  >
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-5 [background-image:repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(100,255,218,0.1)_2px,rgba(100,255,218,0.1)_4px)]"
    />

    <div className="container-page relative z-10">
      <div className="reveal mb-12 text-center">
        <h2 id="education-heading" className="section-title">
          Academic History
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-textSecondary">Continuous learning and professional development</p>
      </div>

      <div className="mb-12 space-y-8">
        {education.map(edu => (
          <article
            key={edu.degree}
            className="glass-card reveal group relative mx-auto max-w-2xl overflow-hidden rounded-lg border-l-4 border-blue-500/30 p-6 hover:border-secondary"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative z-10 mb-3 flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:text-left">
              <div aria-hidden="true" className="text-4xl">
                {edu.icon}
              </div>
              <div className="flex-1">
                <h3 className="gradient-text mb-1 text-xl font-bold">{edu.degree}</h3>
                <p className="mb-2 font-medium text-secondary">{edu.institution}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/50 px-3 py-1 font-mono text-sm text-textSecondary">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm text-secondary">
                    {edu.status}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
