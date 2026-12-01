import { Link } from 'react-router-dom';
import { achievements, certifications, personalInfo } from '../constants';
import Icon from './Icon';

const googleCerts = certifications.filter(cert => cert.issuer === 'Google Cloud');
const topAchievement = achievements[0];

/** Three quick facts a recruiter can scan in seconds; all derived from the data in constants. */
const stats = [
  { value: '2015', label: 'In IT since' },
  { value: String(googleCerts.length), label: 'Google Cloud certifications' },
  ...(topAchievement
    ? [{ value: topAchievement.title.split(' ')[0], label: `${topAchievement.event} ${topAchievement.year}` }]
    : []),
];

const Hero = () => (
  <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="bg-primary pb-16 pt-32 sm:pb-20 sm:pt-40">
    <div className="container-page">
      <p className="eyebrow">{personalInfo.location} · Open to opportunities</p>
      <h1 id="hero-title" className="mb-4 text-4xl font-bold tracking-tight text-textPrimary sm:text-6xl lg:text-7xl">
        {personalInfo.name}
      </h1>
      <p className="mb-6 max-w-3xl text-xl text-secondary sm:text-2xl">{personalInfo.title}</p>
      <p className="max-w-2xl text-lg leading-relaxed text-textSecondary">
        I resolve Google Cloud billing, access and platform issues for enterprise users, and build tools for support
        workflows and AI-assisted guidance.
      </p>

      {googleCerts.length > 0 && (
        <ul aria-label="Certifications" className="mt-8 flex flex-wrap gap-3">
          {googleCerts.map(cert => (
            <li
              key={cert.name}
              className="inline-flex items-center gap-2 rounded-md border border-secondary/30 bg-secondary/5 px-3 py-2 text-sm text-textPrimary"
            >
              <Icon name="badge" className="h-5 w-5 shrink-0 text-secondary" />
              <span>
                {cert.issuer} · {cert.name}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link to="/#projects" className="btn btn-primary">
          View projects
        </Link>
        <Link to={personalInfo.resumePath} className="btn">
          View resume
        </Link>
        <div className="flex flex-wrap gap-5 text-sm sm:ml-2">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-link">
            GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
            LinkedIn
          </a>
          <Link to={personalInfo.cvPath} className="text-link">
            Full CV
          </Link>
        </div>
      </div>

      <dl className="mt-12 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
        {stats.map(stat => (
          <div key={stat.label}>
            <dt className="text-sm text-textSecondary">{stat.label}</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-textPrimary">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
export default Hero;
