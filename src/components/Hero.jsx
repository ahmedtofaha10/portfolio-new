import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import profile from '../data/profile.json';

const Hero = () => {
    return (
        <section id="hero" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 style={{ fontSize: '1.5rem', color: '#888', border: 'none', marginBottom: '0.5rem' }}>Hello, I'm</h2>
                    <motion.h1
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, type: 'spring' }}
                    >
                        {profile.name}
                    </motion.h1>
                    <h3 style={{ fontSize: '2rem', color: '#ccc', marginTop: '1rem' }}>{profile.title}</h3>
                    <p style={{ maxWidth: '600px', margin: '2rem auto', fontSize: '1.1rem', color: '#aaa' }}>
                        {profile.bio}
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
                        <a href="#contact" className="btn">Get in Touch</a>
                        <a href="#projects" className="btn" style={{ backgroundColor: 'transparent', border: '1px solid #646cff' }}>View Work</a>

                        <motion.a
                            href={profile.resumeUrl}
                            download
                            className="btn"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(100, 108, 255, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                background: 'linear-gradient(135deg, #646cff 0%, #535bf2 100%)',
                                border: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                            }}
                        >
                            <FaDownload /> Download Resume
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
