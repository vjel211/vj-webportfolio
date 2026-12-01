import { Link } from 'react-router-dom';
import { personalInfo } from '../constants';
import SectionHeader from './SectionHeader';

const Contact = () => (
  <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="bg-primary py-16 sm:py-24">
    <div className="container-page">
      <SectionHeader
        id="contact-heading"
        eyebrow="06 · Contact"
        title="Hiring for cloud support or AI-agent roles?"
        intro={`Email is the fastest way to reach me. I'm based in ${personalInfo.location} and open to new opportunities.`}
      />

      <div className="reveal flex flex-wrap items-center gap-4">
        <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
          Email me
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
          LinkedIn
        </a>
        <Link to={personalInfo.resumePath} className="btn">
          View resume
        </Link>
      </div>

      <dl className="reveal mt-10 grid max-w-2xl gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-textSecondary">Email</dt>
          <dd className="mt-1 break-all font-mono text-textPrimary">{personalInfo.email}</dd>
        </div>
        <div>
          <dt className="text-sm text-textSecondary">Phone</dt>
          <dd className="mt-1 font-mono text-textPrimary">
            <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="hover:text-secondary">
              {personalInfo.phone}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default Contact;
