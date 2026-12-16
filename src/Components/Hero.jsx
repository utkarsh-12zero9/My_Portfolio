import { motion, useScroll, useTransform } from 'framer-motion';
import Profile from "../assets/Images/Profile.jpg";

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section
            id="home"
            className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20 bg-theme-bg"
        >
            {/* Subtle Ambient Accent Glow */}
            <div className="pointer-events-none absolute top-1/4 -right-32 w-[520px] h-[520px] rounded-full bg-theme-accent/12 blur-[140px]" />
            <div className="pointer-events-none absolute bottom-1/4 -left-32 w-[420px] h-[420px] rounded-full bg-theme-accent/8 blur-[140px]" />

            <div className="container mx-auto px-8 md:px-16 lg:px-24 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ y: y1 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 border border-theme-accent/45 rounded-full bg-theme-accent/10 backdrop-blur-md shadow-[0_0_24px_var(--accent-glow-sm)]"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-accent opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-theme-accent" />
                        </span>
                        <span className="text-theme-text font-mono text-sm tracking-wider font-medium">Available for work</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-['Montserrat'] leading-tight tracking-tighter mb-6">
                        <span className="text-theme-text">Building</span> <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-text via-theme-text to-theme-text/65">
                            Digital
                        </span>{' '}
                        <span className="italic font-serif font-light text-theme-accent drop-shadow-[0_0_25px_var(--accent-glow-md)]">
                            Experiences
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-theme-text/80 max-w-lg leading-relaxed mb-10 font-['Inter'] border-l-2 border-theme-accent/70 pl-4">
                        I'm Utkarsh, a Software Engineer crafting accessible, pixel-perfect interfaces with modern technologies.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <motion.a
                            href="#projects"
                            className="px-8 py-4 bg-theme-accent text-theme-bg font-bold rounded-full transition-all flex items-center gap-2 group hover:bg-theme-text hover:text-theme-bg shadow-[0_0_25px_var(--accent-glow-lg)]"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            View Work
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </motion.a>
                        <motion.a
                            href="#contact"
                            className="px-8 py-4 border border-theme-accent/70 bg-theme-bg/80 text-theme-text font-medium rounded-full hover:bg-theme-accent hover:text-theme-bg hover:shadow-[0_0_25px_var(--accent-glow-md)] transition-all"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Contact Me
                        </motion.a>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    className="relative hidden md:block"
                    style={{ y: y2 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                        {/* Accent Rim-Light Arc Effect */}
                        <div className="absolute inset-4 rounded-full border border-theme-accent/35 shadow-[0_0_60px_var(--accent-glow-sm)] pointer-events-none" />
                        <div className="absolute inset-8 rounded-full bg-theme-accent/10 blur-2xl pointer-events-none" />

                        {/* Image Container */}
                        <div className="absolute inset-10 rounded-full overflow-hidden border-2 border-theme-accent/45 shadow-[0_0_40px_var(--accent-glow-sm)]">
                            <img
                                src={Profile}
                                alt="Utkarsh Kumar Singh"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Floating Badge — MERN (right, ~2 o'clock) */}
                        <motion.div
                            className="absolute -right-4 top-1/4 glass-panel border-theme-text/20 hover:border-theme-accent/60 p-4 rounded-2xl shadow-[0_0_25px_var(--accent-glow-sm)]"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-theme-accent/15 border border-theme-accent/35 flex items-center justify-center text-theme-accent">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                                </div>
                                <div>
                                    <div className="text-xs text-theme-text/70">Stack</div>
                                    <div className="font-bold text-sm text-theme-text">MERN</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge — DSA (upper-left) */}
                        <motion.div
                            className="absolute -left-4 top-[18%] glass-panel border-theme-text/20 hover:border-theme-accent/60 p-4 rounded-2xl shadow-[0_0_25px_var(--accent-glow-sm)]"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-theme-accent/15 border border-theme-accent/35 flex items-center justify-center text-theme-accent">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                </div>
                                <div>
                                    <div className="text-xs text-theme-text/70">Problem Solving</div>
                                    <div className="font-bold text-sm text-theme-text">DSA</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge — AI & ML (bottom-center) */}
                        <motion.div
                            className="absolute bottom-[2%] left-1/2 -translate-x-1/2 glass-panel border-theme-text/20 hover:border-theme-accent/60 p-4 rounded-2xl shadow-[0_0_25px_var(--accent-glow-sm)]"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-theme-accent/15 border border-theme-accent/35 flex items-center justify-center text-theme-accent">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                                </div>
                                <div>
                                    <div className="text-xs text-theme-text/70">Intelligence</div>
                                    <div className="font-bold text-sm text-theme-text">AI &amp; ML</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
