import { skillCategories, certifications } from '../constants';

const Skills = () => (
  <section id="skills" tabIndex={-1} aria-labelledby="skills-heading" className="bg-tertiary py-16 sm:py-20">
    <div className="container-page">
      <div className="reveal mb-12 text-center">
        <h2 id="skills-heading" className="section-title">
          Skills & Certifications
        </h2>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <div
            key={category.title}
            className="glass-card card-hover reveal group relative overflow-hidden rounded-lg p-6 md:[&:last-child:nth-child(odd)]:col-span-2"
          >
            {index === 0 && (
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 -mr-16 -mt-16 h-32 w-32 bg-[radial-gradient(circle,rgba(100,255,218,0.15),transparent_70%)]"
              />
            )}
            <div className="relative z-10">
              <h3 className="gradient-text mb-6 flex items-center gap-3 text-xl font-bold">
                <span aria-hidden="true" className="rounded-lg bg-secondary/10 p-2 text-2xl">
                  {category.icon}
                </span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span
                    key={skill}
                    className="cursor-default rounded-md border border-white/5 bg-primary/50 px-3 py-1.5 text-xs font-medium text-textSecondary transition-colors hover:border-secondary/30 hover:text-textPrimary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {certifications.length > 0 && (
        <div className="glass-card reveal relative overflow-hidden rounded-lg p-8">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 -ml-20 -mt-20 h-40 w-40 bg-[radial-gradient(circle,rgba(100,255,218,0.1),transparent_70%)]"
          />
          <div className="relative z-10">
            <h3 className="gradient-text mb-6 flex items-center gap-3 text-2xl font-bold">
              <span aria-hidden="true" className="text-3xl">
                🏆
              </span>
              Certifications & Credentials
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certifications.map(cert => (
                <div
                  key={cert.name}
                  className="flex items-center gap-3 rounded-lg bg-primary/50 p-4 transition-colors hover:bg-primary/70"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary/20">
                    <span aria-hidden="true" className="text-lg text-secondary">
                      ✓
                    </span>
                  </div>
                  <span className="min-w-0">
                    <span className="block font-medium text-textPrimary">{cert.name}</span>
                    <span className="block text-sm text-textSecondary">
                      {cert.issuer ? `${cert.issuer} · ` : ''}
                      {cert.level}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  </section>
);

export default Skills;
