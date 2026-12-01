import { Link } from 'react-router-dom';
import { personalInfo } from '../constants';
import TechGridBackground from './TechGridBackground';

const Hero = () => (
  <section
    id="home"
    tabIndex={-1}
    aria-labelledby="hero-title"
    className="relative overflow-hidden bg-primary pt-36 pb-20 sm:pt-44 sm:pb-24"
  >
    <TechGridBackground />
    <div className="container-page relative">
      <p className="text-secondary font-mono text-sm mb-6">{personalInfo.location} · Open to opportunities</p>
      <h1 id="hero-title" className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-textPrimary mb-5">
        {personalInfo.name}
      </h1>
      <p className="text-xl sm:text-3xl text-secondary mb-6 max-w-3xl">{personalInfo.title}</p>
      <p className="text-lg text-textSecondary max-w-2xl leading-relaxed">
        I support enterprise applications and Google Cloud users, with a focus on billing, access, and troubleshooting.
        I also build tools for support workflows and AI-assisted guidance, and hold Google Cloud Partner Specialist
        certifications in Gemini Enterprise agent development and deployment.
      </p>
      <div className="flex flex-wrap gap-4 mt-8">
        <Link to="/#projects" className="btn btn-primary">
          View my work
        </Link>
        <Link to={personalInfo.resumePath} className="btn">
          View resume
        </Link>
      </div>
      <div className="flex flex-wrap gap-6 mt-7 text-sm text-textSecondary">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-secondary"
        >
          GitHub
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-secondary"
        >
          LinkedIn
        </a>
        <Link to={personalInfo.cvPath} className="underline underline-offset-4 hover:text-secondary">
          Full CV
        </Link>
      </div>
    </div>
  </section>
);
export default Hero;
