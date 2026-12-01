import { formatPeriod } from '../utils/dates';
import { motion } from 'framer-motion';
import { experiences } from '../constants';
import TechGridBackground from './TechGridBackground';

const Experience = () => {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-heading" className="py-16 sm:py-20 bg-primary relative overflow-hidden">
      <TechGridBackground />

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="mb-12 text-center">
            <h2 id="experience-heading" className="section-title inline-block">Professional Experience</h2>
            <p className="text-textSecondary max-w-2xl mx-auto mt-4">
              A journey through enterprise IT support and cloud platform specialization
            </p>
          </div>

          <div className="relative mt-8">
            {/* Vertical Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-secondary/50 to-transparent hidden md:block"></div>

            <div className="space-y-8 md:pl-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-12 top-8 w-4 h-4 bg-secondary rounded-full border-4 border-primary z-10 hidden md:block shadow-lg shadow-secondary/50"></div>

                  <div className="glass-card card-hover p-6 rounded-lg border-l-4 border-secondary/30 hover:border-secondary transition-all duration-300 relative overflow-hidden group ml-0">
                    {/* Animated Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative z-10">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                        <div>
                          <h3 className="text-xl font-bold gradient-text mb-1">{exp.position}</h3>
                          <p className="text-secondary font-semibold text-lg mb-2">{exp.company}</p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-1">
                          <span className="text-textSecondary font-mono text-sm bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                            {formatPeriod(exp.startDate, exp.endDate)}
                          </span>
                          <span className="text-textSecondary text-sm">{exp.location}</span>
                        </div>
                      </div>

                      <ul className="list-none space-y-2.5 mt-4">
                        {exp.responsibilities.map((resp, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.15 + idx * 0.05 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-3 text-textSecondary group/item"
                          >
                            <span aria-hidden="true" className="text-secondary flex-shrink-0 mt-1 group-hover/item:scale-125 transition-transform">▹</span>
                            <span className="flex-1 leading-relaxed">{resp}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Tech Stack */}
                      {exp.techStack.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-secondary/10">
                          {exp.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className="text-xs font-mono text-secondary px-2 py-0.5 rounded bg-secondary/5 border border-secondary/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;