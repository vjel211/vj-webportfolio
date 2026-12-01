import { personalInfo } from '../constants';

const linkClass = 'min-w-0 break-words transition-colors hover:text-secondary';

const Contact = () => (
  <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="overflow-hidden py-16 sm:py-20">
    <div className="container-page reveal text-center">
      <div className="mb-12">
        <h2 id="contact-heading" className="section-title">
          Get In Touch
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-textSecondary">
          I'm currently open to new opportunities and would love to hear from you. Whether you have a question or just
          want to say hi, I'll try my best to get back to you!
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-8 md:grid-cols-2">
        <div className="min-w-0 rounded-lg bg-tertiary p-5 sm:p-6">
          <h3 className="mb-4 text-xl font-bold text-secondary">Contact Information</h3>
          <ul className="space-y-4 text-left">
            <li className="flex items-center text-textSecondary">
              <span aria-hidden="true" className="mr-2 text-secondary">
                📞
              </span>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className={linkClass}>
                {personalInfo.phone}
              </a>
            </li>
            <li className="flex items-center text-textSecondary">
              <span aria-hidden="true" className="mr-2 text-secondary">
                ✉️
              </span>
              <a href={`mailto:${personalInfo.email}`} className={linkClass}>
                {personalInfo.email}
              </a>
            </li>
            <li className="flex items-center text-textSecondary">
              <span aria-hidden="true" className="mr-2 text-secondary">
                📍
              </span>
              {personalInfo.location}
            </li>
          </ul>
        </div>

        <div className="min-w-0 rounded-lg bg-tertiary p-5 sm:p-6">
          <h3 className="mb-4 text-xl font-bold text-secondary">Professional Profile</h3>
          <ul className="space-y-4 text-left">
            <li className="flex items-center text-textSecondary">
              <span aria-hidden="true" className="mr-2 text-secondary">
                💼
              </span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                LinkedIn Profile
              </a>
            </li>
            <li className="flex items-center text-textSecondary">
              <span aria-hidden="true" className="mr-2 text-secondary">
                💻
              </span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                GitHub Profile
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
