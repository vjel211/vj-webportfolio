import { achievements, certifications } from '../constants';
import { IconTile } from './Icon';
import SectionHeader from './SectionHeader';

const googleCerts = certifications.filter(cert => cert.issuer === 'Google Cloud');
const otherCerts = certifications.filter(cert => cert.issuer !== 'Google Cloud');

/** Credentials first: the Google Cloud certifications are the strongest signal for this audience. */
const Certifications = () => (
  <section
    id="certifications"
    tabIndex={-1}
    aria-labelledby="certifications-heading"
    className="bg-tertiary py-16 sm:py-20"
  >
    <div className="container-page">
      <SectionHeader
        id="certifications-heading"
        eyebrow="01 · Credentials"
        title="Certifications"
        intro="Google Cloud Certified Partner Specialist in Gemini Enterprise agent development and deployment."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {googleCerts.map(cert => (
          <article key={cert.name} className="card reveal p-6">
            <IconTile name="badge" />
            <p className="mt-5 text-sm text-textSecondary">{cert.issuer}</p>
            <h3 className="mt-1 text-xl font-semibold text-textPrimary">{cert.name}</h3>
            <p className="mt-2 text-sm text-secondary">{cert.level}</p>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-4 inline-block text-sm"
              >
                Verify credential<span className="sr-only">: {cert.name}</span>
              </a>
            )}
          </article>
        ))}
      </div>

      {otherCerts.length > 0 && (
        <div className="reveal mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-textSecondary">Other credentials</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {otherCerts.map(cert => (
              <li key={cert.name} className="chip text-sm">
                {cert.name} · {cert.level}
              </li>
            ))}
          </ul>
        </div>
      )}

      {achievements.length > 0 && (
        <div className="reveal mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-textSecondary">Recognition</h3>
          <ul className="mt-4 grid gap-4">
            {achievements.map(item => (
              <li key={`${item.event}-${item.year}`} className="card flex gap-4 p-6">
                <IconTile name="award" />
                <div>
                  <p className="font-semibold text-textPrimary">
                    {item.title} · {item.event}
                  </p>
                  <p className="mt-1 text-sm text-textSecondary">
                    {item.place} · {item.year}
                  </p>
                  <p className="mt-3 leading-relaxed text-textSecondary">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
);

export default Certifications;
