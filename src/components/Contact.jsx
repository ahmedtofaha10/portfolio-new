import { motion } from 'framer-motion';
import profile from '../data/profile.json';

const Contact = () => {
    return (
        <section id="contact" style={{ minHeight: '50vh' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    Contact
                </motion.h2>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', textAlign: 'center' }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '1.2rem', maxWidth: '600px', color: '#ccc' }}
                    >
                        I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </motion.p>
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}
                    >
                        <a href={profile.social.email} className="btn" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                            Say Hello
                        </a>
                    </motion.div>
                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
                        {Object.entries(profile.social).map(([platform, url]) => (
                            platform !== 'email' && (
                                <a key={platform} href={url} target="_blank" rel="noopener noreferrer" style={{ color: '#888', fontSize: '1.1rem', textTransform: 'capitalize' }}>
                                    {platform}
                                </a>
                            )
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
