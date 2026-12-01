import { motion } from 'framer-motion';
import { achievements } from '../constants';

const Achievements = () => {
    return (
        <section id="achievements" tabIndex={-1} aria-labelledby="achievements-heading" className="py-16 sm:py-20 bg-primary relative overflow-hidden">
            {/* Unique Background Grid */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <div className="mb-16 text-center">
                        <h2 id="achievements-heading" className="section-title inline-block">Key Achievements</h2>
                        <p className="text-textSecondary max-w-2xl mx-auto mt-4">
                            Recognition and milestones from the tech innovation landscape
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-12">
                        {achievements.map((achievement, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="max-w-5xl w-full"
                            >
                                <div className="glass-card relative p-8 md:p-12 rounded-3xl border border-secondary/20 overflow-hidden group hover:border-secondary/50 transition-all duration-500 shadow-2xl shadow-secondary/5">

                                    {/* Glowing Aura */}
                                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors duration-500"></div>

                                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left relative z-10">
                                        <div className="flex-shrink-0">
                                            <motion.div
                                                
                                                
                                                className="w-24 h-24 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-2xl flex items-center justify-center border border-secondary/30 group-hover:scale-110 transition-transform duration-500"
                                            >
                                                <span aria-hidden="true" className="text-5xl drop-shadow-lg">{achievement.icon}</span>
                                            </motion.div>
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                                                <div>
                                                    <h3 className="text-3xl font-bold gradient-text">{achievement.title}</h3>
                                                    <p className="text-secondary font-mono text-lg">{achievement.event}</p>
                                                </div>
                                                <div className="flex flex-col items-center md:items-end">
                                                    <span className="text-textSecondary text-sm font-bold bg-secondary/10 px-4 py-1 rounded-full border border-secondary/20">
                                                        {achievement.year}
                                                    </span>
                                                    <span className="text-textSecondary text-xs mt-1 uppercase tracking-widest opacity-80">
                                                        {achievement.place}
                                                    </span>
                                                </div>
                                            </div>

                                            <p className="text-textSecondary text-lg leading-relaxed mb-6">
                                                {achievement.description}
                                            </p>


                                        </div>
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

export default Achievements;
