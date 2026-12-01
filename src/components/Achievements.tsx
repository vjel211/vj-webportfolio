import { achievements } from '../constants';

const Achievements = () => (
  <section
    id="achievements"
    tabIndex={-1}
    aria-labelledby="achievements-heading"
    className="relative overflow-hidden bg-primary py-16 sm:py-20"
  >
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
    />

    <div className="container-page relative z-10">
      <div className="reveal mb-16 text-center">
        <h2 id="achievements-heading" className="section-title">
          Key Achievements
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-textSecondary">
          Recognition and milestones from the tech innovation landscape
        </p>
      </div>

      <div className="flex flex-col items-center gap-12">
        {achievements.map(achievement => (
          <article key={`${achievement.event}-${achievement.year}`} className="reveal w-full max-w-5xl">
            <div className="glass-card group relative overflow-hidden rounded-3xl border border-secondary/20 p-6 shadow-2xl shadow-secondary/5 hover:border-secondary/50 sm:p-8 md:p-12">
              <div
                aria-hidden="true"
                className="absolute -right-24 -top-24 h-64 w-64 bg-[radial-gradient(circle,rgba(100,255,218,0.12),transparent_70%)]"
              />

              <div className="relative z-10 flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:text-left">
                <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl border border-secondary/30 bg-gradient-to-br from-secondary/20 to-secondary/5">
                  <span aria-hidden="true" className="text-5xl drop-shadow-lg">
                    {achievement.icon}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                    <div>
                      <h3 className="gradient-text text-2xl font-bold sm:text-3xl">{achievement.title}</h3>
                      <p className="font-mono text-lg text-secondary">{achievement.event}</p>
                    </div>
                    <div className="flex flex-col items-center md:items-end">
                      <span className="rounded-full border border-secondary/20 bg-secondary/10 px-4 py-1 text-sm font-bold text-textSecondary">
                        {achievement.year}
                      </span>
                      <span className="mt-1 text-xs uppercase tracking-widest text-textSecondary opacity-80">
                        {achievement.place}
                      </span>
                    </div>
                  </div>

                  <p className="mb-6 text-lg leading-relaxed text-textSecondary">{achievement.description}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Achievements;
