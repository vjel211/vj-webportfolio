import { projects } from '../constants';
import { IconTile } from './Icon';
import SectionHeader from './SectionHeader';

const Projects = () => (
  <section id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="bg-primary py-16 sm:py-20">
    <div className="container-page">
      <SectionHeader
        id="projects-heading"
        eyebrow="02 · Work"
        title="Selected projects"
        intro="Internal tools that automate support workflows, built on Google Apps Script with Salesforce and Google Workspace and developed with the help of Gemini and other LLM tools, plus AI-assisted guidance with Gemini."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map(project => (
          <article key={project.title} className="card reveal flex flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <IconTile name={project.icon} />
              <span className="rounded-full border border-secondary/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                {project.status}
              </span>
            </div>

            <h3 className="mt-6 text-2xl font-semibold text-textPrimary">{project.title}</h3>
            <p className="mt-3 leading-relaxed text-textSecondary">{project.description}</p>
            <p className="mt-4 leading-relaxed text-textSecondary">
              <strong className="font-semibold text-textPrimary">Problem: </strong>
              {project.problem}
            </p>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-textSecondary">Capabilities</h4>
            <ul className="mt-3 space-y-2">
              {project.highlights.map(highlight => (
                <li key={highlight} className="flex gap-3 text-sm text-textSecondary">
                  <span aria-hidden="true" className="text-secondary">
                    ▹
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-textSecondary">{project.evidenceNote}</p>

            <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {project.techStack.map(tech => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
