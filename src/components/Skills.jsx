import { motion } from 'framer-motion';
import profile from '../data/profile.json';
import {
    SiLaravel, SiGo, SiPhp, SiNodedotjs, SiPython,
    SiReact, SiVuedotjs, SiJavascript, SiHtml5, SiCss3, SiTailwindcss,
    SiDocker, SiMysql, SiPostgresql, SiRedis, SiGit,
    SiSymfony, SiLivewire, SiAlpinedotjs, SiKubernetes,
    SiTensorflow, SiLinux, SiGooglecloud
} from 'react-icons/si';
import { FaServer, FaNetworkWired, FaAws, FaCode, FaBrain } from 'react-icons/fa';

const iconMap = {
    "Laravel": SiLaravel,
    "Go": SiGo,
    "Go (Golang)": SiGo,
    "PHP": SiPhp,
    "Node.js": SiNodedotjs,
    "Python": SiPython,
    "React": SiReact,
    "Vue.js": SiVuedotjs,
    "JavaScript": SiJavascript,
    "HTML5": SiHtml5,
    "CSS3": SiCss3,
    "Tailwind CSS": SiTailwindcss,
    "Docker": SiDocker,
    "AWS": FaAws,
    "MySQL": SiMysql,
    "PostgreSQL": SiPostgresql,
    "Redis": SiRedis,
    "Git": SiGit,
    "gRPC": FaNetworkWired,
    "REST APIs": FaServer,
    "Symfony": SiSymfony,
    "Livewire": SiLivewire,
    "Alpine.js": SiAlpinedotjs,
    "Kubernetes": SiKubernetes,
    "Google Cloud AI": SiGooglecloud,
    "Vertex AI": FaBrain,
    "TensorFlow": SiTensorflow,
    "Linux": SiLinux,
    "TDD/DDD": FaCode
};

const Skills = () => {
    return (
        <section id="skills" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                    style={{ marginBottom: '3rem' }}
                >
                    Technical Arsenal
                </motion.h2>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '2rem'
                }}>
                    {profile.skills.map((skill, index) => {
                        const Icon = iconMap[skill] || FaServer;
                        return (
                            <motion.div
                                key={skill}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 20,
                                    delay: index * 0.05
                                }}
                                whileHover={{
                                    scale: 1.2,
                                    rotate: 5,
                                    color: '#646cff',
                                    filter: 'drop-shadow(0 0 8px rgba(100, 108, 255, 0.5))'
                                }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '1.5rem',
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    borderRadius: '16px',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    width: '120px',
                                    cursor: 'pointer'
                                }}
                            >
                                <Icon size={40} />
                                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{skill}</span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;
