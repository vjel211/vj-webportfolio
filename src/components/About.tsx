import { personalInfo } from '../constants';

const About = () => (
  <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="py-16 sm:py-20 bg-primary">
    <div className="container-page">
      <h2 id="about-heading" className="section-title">
        About me
      </h2>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5 text-textSecondary text-lg leading-relaxed">
          {personalInfo.about.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="text-secondary font-medium">IT career since 2015 · GCP & enterprise support</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-textPrimary mb-5">Career milestones</h3>
          <ol className="space-y-5 border-l border-secondary/30 pl-5">
            {personalInfo.careerJourney.map(step => (
              <li key={step.period}>
                <p className="text-textPrimary">{step.title}</p>
                <p className="text-sm text-textSecondary mt-1">{step.period}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);
export default About;
