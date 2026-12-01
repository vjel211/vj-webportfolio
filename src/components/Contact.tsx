import { motion } from 'framer-motion';
import { personalInfo } from '../constants';

const Contact = () => {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="py-16 sm:py-20 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-12">
            <h2 id="contact-heading" className="section-title inline-block">Get In Touch</h2>
            <p className="text-textSecondary max-w-2xl mx-auto mt-4">
              I'm currently open to new opportunities and would love to hear from you.
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mt-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-tertiary p-5 sm:p-6 rounded-lg min-w-0"
            >
              <h3 className="text-xl font-bold text-secondary mb-4">Contact Information</h3>
              <ul className="space-y-4 text-left">
                <li className="flex items-center text-textSecondary">
                  <span aria-hidden="true" className="text-secondary mr-2">📞</span>
                  <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="hover:text-secondary transition-colors break-words min-w-0">
                    {personalInfo.phone}
                  </a>
                </li>
                <li className="flex items-center text-textSecondary">
                  <span aria-hidden="true" className="text-secondary mr-2">✉️</span>
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-secondary transition-colors break-words min-w-0">
                    {personalInfo.email}
                  </a>
                </li>
                <li className="flex items-center text-textSecondary">
                  <span aria-hidden="true" className="text-secondary mr-2">📍</span>
                  {personalInfo.location}
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-tertiary p-5 sm:p-6 rounded-lg min-w-0"
            >
              <h3 className="text-xl font-bold text-secondary mb-4">Professional Profile</h3>
              <ul className="space-y-4 text-left">
                <li className="flex items-center text-textSecondary">
                  <span aria-hidden="true" className="text-secondary mr-2">💼</span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors break-words min-w-0"
                  >
                    LinkedIn Profile
                  </a>
                </li>
                <li className="flex items-center text-textSecondary">
                  <span aria-hidden="true" className="text-secondary mr-2">💻</span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors break-words min-w-0"
                  >
                    GitHub Profile
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact; 