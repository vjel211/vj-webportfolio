import React from 'react';
import { personalInfo, navLinks } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-primary pt-20 pb-10 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6 sm:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2 space-y-6">
                        <div className="relative inline-block">
                            <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-purple-600 rounded-lg blur opacity-25"></div>
                            <h2 className="relative text-2xl font-bold text-secondary font-mono tracking-tighter">
                                {"<Von />"}
                            </h2>
                        </div>
                        <p className="text-textSecondary text-lg max-w-md leading-relaxed">
                            Bridging Technical Excellence with Business Solutions. Specializing in Google Cloud Platform and Enterprise IT Operations.
                        </p>
                        <div className="flex gap-4">
                            <a aria-label="GitHub profile" href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-secondary/50 text-textSecondary hover:text-secondary transition-all">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.8 3.76-2.8 3.76z" /></svg>
                            </a>
                            <a aria-label="LinkedIn profile" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-secondary/50 text-textSecondary hover:text-secondary transition-all">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-white font-mono text-sm uppercase tracking-widest font-bold">Quick Links</h3>
                        <ul className="space-y-4">
                            {navLinks.slice(0, 4).map((link) => (
                                <li key={link.id}>
                                    <Link to={`/#${link.link}`} className="text-textSecondary hover:text-secondary transition-colors cursor-pointer capitalize font-mono text-sm">
                                        {link.link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-white font-mono text-sm uppercase tracking-widest font-bold">More</h3>
                        <ul className="space-y-4">
                            {navLinks.slice(4).map((link) => (
                                <li key={link.id}>
                                    <Link to={`/#${link.link}`} className="text-textSecondary hover:text-secondary transition-colors cursor-pointer capitalize font-mono text-sm">
                                        {link.link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-textSecondary text-xs font-mono">
                        © {new Date().getFullYear()} Von Joefrey Orpia (VJ Orpia). Built with React & Tailwind.
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-mono text-textSecondary">Available for new opportunities</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
