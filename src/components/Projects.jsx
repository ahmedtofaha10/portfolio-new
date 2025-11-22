import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profile from '../data/profile.json';
import { FaChevronDown, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <section id="projects" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                    style={{ marginBottom: '3rem' }}
                >
                    Featured Projects
                </motion.h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {profile.projects.map((project, index) => {
                        const isExpanded = expandedId === project.id;

                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => toggleExpand(project.id)}
                                style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                    borderRadius: '16px',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(10px)',
                                    transition: 'background-color 0.3s ease'
                                }}
                                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.06)' }}
                            >
                                {/* Banner Header */}
                                <div style={{
                                    padding: '1.5rem 2rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: '1rem'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
                                        <span style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 'bold',
                                            color: isExpanded ? '#646cff' : '#fff',
                                            transition: 'color 0.3s ease'
                                        }}>
                                            0{index + 1}
                                        </span>
                                        <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{project.title}</h3>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        {!isExpanded && (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                {project.tech.slice(0, 3).map(t => (
                                                    <span key={t} style={{ fontSize: '0.8rem', color: '#888' }}>{t}</span>
                                                ))}
                                                {project.tech.length > 3 && <span style={{ fontSize: '0.8rem', color: '#888' }}>+</span>}
                                            </div>
                                        )}
                                        <motion.div
                                            animate={{ rotate: isExpanded ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <FaChevronDown color="#646cff" />
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div style={{
                                                padding: '0 2rem 2rem 2rem',
                                                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                                                marginTop: '0.5rem'
                                            }}>
                                                <p style={{
                                                    color: '#ccc',
                                                    fontSize: '1.1rem',
                                                    lineHeight: '1.8',
                                                    maxWidth: '800px',
                                                    margin: '1.5rem 0'
                                                }}>
                                                    {project.description}
                                                </p>

                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '2rem' }}>
                                                    {project.tech.map((tech) => (
                                                        <span key={tech} style={{
                                                            backgroundColor: 'rgba(100, 108, 255, 0.1)',
                                                            color: '#646cff',
                                                            padding: '6px 14px',
                                                            borderRadius: '20px',
                                                            fontSize: '0.9rem',
                                                            fontWeight: '500'
                                                        }}>
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>

                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn"
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '0.5rem',
                                                        padding: '10px 24px'
                                                    }}
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    View Project <FaExternalLinkAlt size={14} />
                                                </a>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
