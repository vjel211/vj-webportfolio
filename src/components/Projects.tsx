import { motion } from 'framer-motion';
import { projects } from '../constants';
import GlassIcon from './GlassIcon';

const Projects = () => {
    return (
        <section id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="py-16 sm:py-20 bg-tertiary relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -ml-48 -mb-48"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <div className="mb-16 text-center">
                        <h2 id="projects-heading" className="section-title inline-block">Selected Projects</h2>
                        <p className="text-textSecondary max-w-2xl mx-auto mt-4">
                            Tools for support workflows and AI-assisted guidance
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="glass-card group overflow-hidden rounded-2xl border border-white/5 hover:border-secondary/30 transition-all duration-500"
                            >
                                {/* Visual Header */}
                                <div className="h-32 bg-primary/40 relative overflow-hidden border-b border-white/5">
                                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent group-hover:scale-110 transition-transform duration-700"></div>

                                    {/* Floating Icon Layout */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-secondary/20 blur-2xl rounded-full scale-150 group-hover:bg-secondary/40 transition-colors duration-500"></div>
                                            <GlassIcon
                                                name={project.icon}
                                                size="lg"
                                                className="relative z-10 drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Status Badge */}
                                    <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md border border-secondary/20 px-3 py-1 rounded-full">
                                        <span className="text-xs font-bold text-secondary uppercase tracking-widest">
                                            {project.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5 sm:p-8">
                                    <h3 className="text-2xl font-bold text-textPrimary mb-3 group-hover:text-secondary transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-textSecondary mb-6 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <p className="text-textSecondary mb-5 leading-relaxed"><strong className="text-textPrimary">Problem: </strong>{project.problem}</p>
                                    <div className="space-y-4">
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-textSecondary">Capabilities</h4>
                                        <ul className="space-y-2">
                                            {project.highlights.map((highlight, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: index * 0.1 + idx * 0.1 }}
                                                    viewport={{ once: true }}
                                                    className="flex gap-3 text-sm text-textSecondary"
                                                >
                                                    <span aria-hidden="true" className="text-secondary font-bold">▹</span>
                                                    <span>{highlight}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>

                                    <p className="mt-6 text-sm text-textSecondary">{project.evidenceNote}</p>

                                    {/* Tech Stack Footer */}
                                    <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                                        {project.techStack.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="text-xs font-mono text-secondary px-2.5 py-1 rounded-md bg-secondary/5 border border-secondary/10"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
