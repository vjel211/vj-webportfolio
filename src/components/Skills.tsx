import { motion } from 'framer-motion';
import { skillCategories, certifications } from '../constants';

const Skills = () => {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-heading" className="py-16 sm:py-20 bg-tertiary">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="mb-12 text-center">
            <h2 id="skills-heading" className="section-title inline-block">Skills & Certifications</h2>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card card-hover p-6 rounded-lg relative overflow-hidden group md:[&:last-child:nth-child(odd)]:col-span-2"
              >
                {/* Gradient accent for first card */}
                {index === 0 && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/20 to-purple-500/20 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                )}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold gradient-text mb-6 flex items-center gap-3">
                                        <span aria-hidden="true" className="text-2xl p-2 bg-secondary/10 rounded-lg">{category.icon}</span>
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                        viewport={{ once: true }}
                        className="text-xs font-medium text-textSecondary bg-primary/50 border border-white/5 px-3 py-1.5 rounded-md hover:border-secondary/30 hover:text-textPrimary transition-all cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          {certifications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-lg relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-secondary/10 to-purple-500/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center gap-3">
                  <span aria-hidden="true" className="text-3xl">🏆</span>
                  Certifications & Credentials
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 p-4 bg-primary/50 rounded-lg hover:bg-primary/70 transition-colors"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                        <span aria-hidden="true" className="text-secondary text-lg">✓</span>
                      </div>
                      <span className="min-w-0">
                        <span className="block text-textPrimary font-medium">{cert.name}</span>
                        <span className="block text-sm text-textSecondary">{cert.issuer ? `${cert.issuer} · ` : ''}{cert.level}</span>
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;