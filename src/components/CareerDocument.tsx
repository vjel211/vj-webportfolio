import { formatPeriod } from '../utils/dates';
import { Link } from 'react-router-dom';
import {
  personalInfo,
  experiences,
  skillCategories,
  education,
  certifications,
  projects,
  achievements,
} from '../constants';
import './career-document.css';

type Props = { variant: 'resume' | 'cv' };
const CareerDocument = ({ variant }: Props) => {
  const detailed = variant === 'cv';
  return (
    <div className="career-page">
      <div className="document-toolbar" aria-label="Document controls">
        <Link to="/">← Portfolio</Link>
        <div className="document-actions">
          <Link to={detailed ? '/resume' : '/cv'}>{detailed ? 'View resume' : 'Full CV'}</Link>
          <button type="button" onClick={() => window.print()}>
            Print / save PDF
          </button>
        </div>
        <p>To download, choose “Save as PDF” in your browser’s print dialog.</p>
      </div>
      <main id="main-content" tabIndex={-1} className={`career-document ${variant}-document`}>
        <header className="document-header">
          <p className="document-kind">{detailed ? 'Curriculum Vitae' : 'Resume'}</p>
          <h1>{personalInfo.name}</h1>
          <p className="document-role">{personalInfo.title}</p>
          <div className="document-contact">
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>{personalInfo.phone}</a>
            <span>{personalInfo.location}</span>
            <a href={personalInfo.linkedin}>{personalInfo.linkedin.replace('https://www.', '')}</a>
            <a href={personalInfo.github}>{personalInfo.github.replace('https://', '')}</a>
          </div>
        </header>
        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading">Professional summary</h2>
          {detailed ? (
            personalInfo.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)
          ) : (
            <p>
              Application support professional with an IT career spanning field service, ATM operations, e-commerce
              support, and enterprise cloud platforms. Focused on GCP billing, access inquiries, incident resolution,
              and support workflow tools. Google Cloud Certified Partner Specialist in Gemini Enterprise agent
              development and deployment.
            </p>
          )}
        </section>
        <section aria-labelledby="experience-heading">
          <h2 id="experience-heading">Professional experience</h2>
          {experiences.map(exp => (
            <article key={`${exp.company}-${exp.position}`} className="document-entry">
              <div className="document-entry-heading">
                <h3>{exp.position}</h3>
                <span>{formatPeriod(exp.startDate, exp.endDate)}</span>
              </div>
              <p className="document-employer">
                {exp.company} · {exp.location}
              </p>
              <ul>
                {(detailed ? exp.responsibilities : exp.resumeBullets).map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {detailed && <p className="document-stack">Tools: {exp.techStack.join(', ')}</p>}
            </article>
          ))}
        </section>
        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading">Selected projects</h2>
          {projects.map(project => (
            <article key={project.title} className="document-entry">
              <h3>{project.title}</h3>
              <p>{detailed ? project.description : project.resumeSummary}</p>
              {detailed && (
                <ul>
                  {project.highlights.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <p className="document-stack">
                {project.techStack.join(', ')} · {project.status}
              </p>
            </article>
          ))}
        </section>
        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading">Technical skills</h2>
          <dl className="document-skills">
            {skillCategories.map(category => (
              <div key={category.title}>
                <dt>{category.title}</dt>
                <dd>{(detailed ? category.skills : category.resumeSkills).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          {education.map(item => (
            <div key={item.degree} className="document-entry">
              <h3>{item.degree}</h3>
              <p>
                {item.institution} · {item.period} · {item.status}
              </p>
            </div>
          ))}
        </section>
        <section aria-labelledby="credentials-heading">
          <h2 id="credentials-heading">Credentials and awards</h2>
          <ul>
            {certifications.map(item => (
              <li key={item.name}>
                {item.name} — {item.level}
                {item.issuer ? `, ${item.issuer}` : ''}
              </li>
            ))}
            {achievements.map(item => (
              <li key={item.event}>
                {item.title} — {item.event} ({item.year})
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};
export default CareerDocument;
