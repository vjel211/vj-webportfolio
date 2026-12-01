import { motion } from 'framer-motion';
import { education } from '../constants';

const Education = () => {
  return (
    <section id="education" tabIndex={-1} aria-labelledby="education-heading" className="py-16 sm:py-20 bg-tertiary relative overflow-hidden">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(100, 255, 218, 0.1) 2px,
            rgba(100, 255, 218, 0.1) 4px
          )`
        }}></div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              id="education-heading"
              className="section-title inline-block"
            >
              Academic History
            </motion.h2>
            <p className="text-textSecondary max-w-2xl mx-auto mt-4">
              Continuous learning and professional development
            </p>
          </div>

          {/* Education Timeline */}
          <div className="mb-12">
            <div className="relative">
              {/* Timeline Line */}
              {education.length > 1 && (
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-secondary/50 to-transparent hidden md:block"></div>
              )}

              <div className={`space-y-8 ${education.length > 1 ? 'md:pl-12' : ''}`}>
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    {education.length > 1 && (
                      <div className="absolute -left-12 top-6 w-4 h-4 bg-secondary rounded-full border-4 border-tertiary z-10 hidden md:block shadow-lg shadow-secondary/50"></div>
                    )}

                    <div className={`glass-card p-6 rounded-lg border-l-4 ${edu.borderColor} relative overflow-hidden group hover:border-secondary transition-all duration-300 mx-auto max-w-2xl`}>
                      {/* Gradient Background */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                      <div className="relative z-10">
                        <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4 mb-3">
                          <div aria-hidden="true" className="text-4xl">{edu.icon}</div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold gradient-text mb-1">{edu.degree}</h3>
                            <p className="text-secondary font-medium mb-2">{edu.institution}</p>
                            <div className="flex flex-wrap gap-3 items-center">
                              <span className="text-textSecondary text-sm font-mono bg-primary/50 px-3 py-1 rounded-full">
                                {edu.period}
                              </span>
                              <span className="text-textSecondary text-sm bg-secondary/10 text-secondary px-3 py-1 rounded-full border border-secondary/30">
                                {edu.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>


        </motion.div>
      </div>
    </section>
  );
};

export default Education;

