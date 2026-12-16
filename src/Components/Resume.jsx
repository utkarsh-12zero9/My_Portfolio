import { motion } from 'framer-motion';

const Resume = () => {
  const skillsPreview = [
    'Full-Stack Development',
    'Machine Learning & DL',
    'Generative AI',
    'RAG',
    'React & Next.js',
    'TypeScript',
    'Problem Solving'
  ];

  return (
    <section id="resume" className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-8 md:px-16 lg:px-24 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-['Montserrat'] mb-8 text-theme-text">
            My <span className="text-theme-accent">Resume</span>
          </h2>

          <div className="glass-panel border-theme-text/25 p-8 md:p-12 rounded-3xl shadow-[0_0_40px_var(--accent-glow-sm)]">
            <p className="text-lg md:text-xl text-theme-text/85 mb-10 leading-relaxed font-['Inter']">
              I'm <span className="text-theme-accent font-semibold">Utkarsh Kumar Singh</span>, a Software Engineer from Ghaziabad, India. I specialize in building scalable, high-performance web applications using React, Next.js, and TypeScript, alongside engineering intelligent systems with Generative AI (RAG, LLMs), Machine Learning, and Deep Learning.
            </p>

            <div className="mb-10">
              <h3 className="text-xl font-bold text-theme-accent mb-6 font-['Montserrat']">Core Competencies</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skillsPreview.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-theme-text/5 border border-theme-text/20 text-theme-text font-mono text-sm shadow-sm hover:border-theme-accent hover:bg-theme-accent/15 transition-colors"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.08 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.a
              href="/Utkarsh_Resume.pdf"
              download="Utkarsh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-theme-accent text-theme-bg font-bold rounded-full hover:bg-theme-text hover:shadow-[0_0_25px_var(--accent-glow-lg)] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;