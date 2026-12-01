import { education, personalInfo } from '../constants';
import { IconTile } from './Icon';
import SectionHeader from './SectionHeader';

const About = () => (
  <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="bg-tertiary py-16 sm:py-20">
    <div className="container-page">
      <SectionHeader id="about-heading" eyebrow="05 · About" title="About me" />
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="reveal space-y-5 text-lg leading-relaxed text-textSecondary lg:col-span-2">
          <p>
            I'm {personalInfo.name}, known as <span className="text-textPrimary">Von Orpia</span> or{' '}
            <span className="text-textPrimary">VJ</span>, and I've worked in IT since 2015.
          </p>
          {personalInfo.about.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="reveal space-y-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-textSecondary">Career milestones</h3>
            <ol className="mt-5 space-y-5 border-l border-secondary/30 pl-5">
              {personalInfo.careerJourney.map(step => (
                <li key={step.period}>
                  <p className="text-textPrimary">{step.title}</p>
                  <p className="mt-1 font-mono text-sm text-textSecondary">{step.period}</p>
                </li>
              ))}
            </ol>
          </div>

          {education.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-textSecondary">Education</h3>
              <ul className="mt-5 space-y-4">
                {education.map(item => (
                  <li key={item.degree} className="card flex gap-4 p-5">
                    <IconTile name="education" />
                    <div>
                      <p className="font-medium text-textPrimary">{item.degree}</p>
                      <p className="mt-1 text-sm text-secondary">{item.institution}</p>
                      <p className="mt-1 font-mono text-sm text-textSecondary">
                        {item.period} · {item.status}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
);
export default About;
