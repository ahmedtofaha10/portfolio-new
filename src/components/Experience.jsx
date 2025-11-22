import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import profile from '../data/profile.json';

const Experience = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center start"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section id="experience" ref={ref} style={{ position: 'relative', padding: '5rem 0' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                    style={{
                        marginBottom: '4rem',
                        fontSize: '2.5rem',
                        fontWeight: 'bold',
                        background: 'linear-gradient(to right, #fff, #646cff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}
                >
                    Experience
                </motion.h2>

                <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
                    {/* Vertical Line */}
                    <motion.div
                        style={{
                            scaleY,
                            position: 'absolute',
                            left: '20px',
                            top: 0,
                            bottom: 0,
                            width: '2px',
                            background: '#646cff',
                            originY: 0,
                            zIndex: 0
                        }}
                    />

                    {profile.experience.map((job, index) => (
                        <TimelineItem key={job.id} job={job} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const TimelineItem = ({ job, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{
                position: 'relative',
                marginBottom: '3rem',
                paddingLeft: '60px',
                display: 'flex',
                alignItems: 'center'
            }}
        >
            {/* Center Dot */}
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{
                    position: 'absolute',
                    left: '11px',
                    top: '0', // Aligned with top of card
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: '#646cff',
                    border: '4px solid #1a1a1a',
                    zIndex: 10
                }}
            />

            {/* Content Card */}
            <motion.div
                whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(100, 108, 255, 0.1)" }}
                style={{
                    width: '100%',
                    padding: '2rem',
                    borderRadius: '16px',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    transition: 'border-color 0.3s ease'
                }}
            >
                <span style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    marginBottom: '1rem',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    color: '#818cf8',
                    backgroundColor: 'rgba(100, 108, 255, 0.1)',
                    borderRadius: '9999px'
                }}>
                    {job.period}
                </span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.25rem' }}>{job.role}</h3>
                <h4 style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '1rem' }}>{job.company}</h4>
                <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
                    {job.description}
                </p>
            </motion.div>
        </motion.div>
    );
};

export default Experience;
