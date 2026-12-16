import { motion } from 'framer-motion';

const About = () => {
    const skills = [
        'LangChain', 'LangGraph', 'RAG', 'AI', 'Vibe Coding', 'Agentic AI (Learning)','JavaScript (ES6+)', 'React', 'Node.js', 'Express.js', 'TypeScript',
        'Tailwind CSS', 'Next.js', 'WebSockets','MongoDB', 'Python',
        'C/C++', 'Machine Learning', 'Redux Toolkit',
        'Express.js', 'Git', 'GitHub', 'Sanity CMS', 'GSAP', 'Framer Motion', 'DSA', 'System Design', 'Operating Systems', 'Computer Networks', 'Database', 'Mobile App Development (Learning)'
    ];

    const education = [
        {
            degree: 'B.Tech in CSE (AI&ML)',
            institution: 'KIET Group of Institutions (AKTU)',
            year: '2023-2027'
        },
        {
            degree: 'Higher Secondary (12th)',
            institution: 'Army Public School',
            year: '2021-2022 | 83.8%'
        },
        {
            degree: 'Secondary (10th)',
            institution: 'Army Public School',
            year: '2019-2020 | 89%'
        },
    ];

    return (
        <section id="about" className="py-16 relative overflow-hidden">
            <div className="container mx-auto px-8 md:px-16 lg:px-24 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Bio */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold font-['Montserrat'] mb-8 text-theme-text">
                            About <span className="text-theme-accent">Me</span>
                        </h2>

                        <div className="space-y-6 text-lg text-theme-text/80 font-['Inter'] leading-relaxed">
                            <p>
                                I’m a passionate Software Engineer based in Ghaziabad, India. My journey in tech started with a curiosity for how things work on the web, which evolved into engineering scalable, high-performance web applications and AI-driven solutions.
                            </p>
                            <p>
                                I specialize in modern full-stack development using React, Next.js, and TypeScript, alongside Generative AI (RAG, LLMs), Machine Learning, and Deep Learning. I have a solid foundation in DSA with 500+ solved problems and a passion for building user-centric, high-impact products.
                            </p>
                        </div>

                        <div className="mt-12">
                            <h3 className="text-2xl font-bold text-theme-accent mb-6 font-['Montserrat']">Education</h3>
                            <div className="space-y-6">
                                {education.map((edu, index) => (
                                    <div key={index} className="border-l-2 border-theme-accent/70 pl-6 py-1">
                                        <h4 className="text-xl font-semibold text-theme-text">{edu.degree}</h4>
                                        <p className="text-theme-accent font-medium">{edu.institution}</p>
                                        <p className="text-sm text-theme-text/60 mt-1">{edu.year}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold text-theme-accent mb-8 font-['Montserrat']">Technical Arsenal</h3>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    className="px-4 py-2 rounded-full bg-theme-accent/8 border border-theme-accent/25 text-theme-text text-sm font-medium hover:bg-theme-accent/15 hover:border-theme-accent/60 hover:text-theme-text hover:shadow-[0_0_15px_var(--accent-glow-sm)] transition-all cursor-default"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-theme-accent/12 to-theme-bg border border-theme-text/25 hover:border-theme-accent/50 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-theme-accent rounded-full blur-3xl opacity-25" />
                            <h4 className="text-xl font-bold text-theme-accent mb-4 relative z-10">Beyond Code</h4>
                            <ul className="space-y-3 text-theme-text/80 relative z-10">
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-theme-accent" />
                                    Member of DevUp Club, KIET
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-theme-text" />
                                    Team Player
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-theme-accent" />
                                    Quick Learner
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;