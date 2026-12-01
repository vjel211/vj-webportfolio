import { projects } from '../constants';
import GlassIcon from './GlassIcon';

const Projects = () => (
  <section
    id="projects"
    tabIndex={-1}
    aria-labelledby="projects-heading"
    className="relative overflow-hidden bg-tertiary py-16 sm:py-20"
  >
    {/* Decorative glows: radial gradients instead of blur filters, so nothing is re-blurred on scroll. */}
    <div
      aria-hidden="true"
      className="absolute right-0 top-0 -mr-48 -mt-48 h-96 w-96 bg-[radial-gradient(circle,rgba(100,255,218,0.08),transparent_70%)]"
    />
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-0 -mb-48 -ml-48 h-96 w-96 bg-[radial-gradient(circle,rgba(168,85,247,0.08),transparent_70%)]"
    />

    <div className="container-page relative z-10">
      <div className="reveal mb-16 text-center">
        <h2 id="projects-heading" className="section-title">
          Selected Projects
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-textSecondary">
          Tools for support workflows and AI-assisted guidance
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {projects.map(project => (
          <article
            key={project.title}
            className="glass-card reveal group overflow-hidden rounded-2xl border border-white/5 hover:border-secondary/30"
          >
            <div className="relative h-32 overflow-hidden border-b border-white/5 bg-primary/40">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-start pl-6 sm:justify-center sm:pl-0">
                <GlassIcon name={project.icon} size="lg" className="relative z-10" />
              </div>
              <div className="absolute right-4 top-4 rounded-full border border-secondary/20 bg-primary/90 px-3 py-1">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">{project.status}</span>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <h3 className="mb-3 text-2xl font-bold text-textPrimary transition-colors group-hover:text-secondary">
                {project.title}
              </h3>
              <p className="mb-6 leading-relaxed text-textSecondary">{project.description}</p>
              <p className="mb-5 leading-relaxed text-textSecondary">
                <strong className="text-textPrimary">Problem: </strong>
                {project.problem}
              </p>
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-textSecondary">Capabilities</h4>
                <ul className="space-y-2">
                  {project.highlights.map(highlight => (
                    <li key={highlight} className="flex gap-3 text-sm text-textSecondary">
                      <span aria-hidden="true" className="font-bold text-secondary">
                        ▹
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-sm text-textSecondary">{project.evidenceNote}</p>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-white/5 pt-6">
                {project.techStack.map(tech => (
                  <span
                    key={tech}
                    className="rounded-md border border-secondary/10 bg-secondary/5 px-2.5 py-1 font-mono text-xs text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
