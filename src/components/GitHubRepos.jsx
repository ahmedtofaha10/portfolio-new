import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import profile from '../data/profile.json';

const GitHubRepos = () => {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch repos');
                }
                return response.json();
            })
            .then(data => {
                setRepos(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Could not load repositories.');
                setLoading(false);
            });
    }, []);

    return (
        <section id="github-repos">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    Latest GitHub Repos
                </motion.h2>

                {loading && <p style={{ color: '#888', textAlign: 'center' }}>Loading repositories...</p>}
                {error && <p style={{ color: '#ff4444', textAlign: 'center' }}>{error}</p>}

                {!loading && !error && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {repos.map((repo, index) => (
                            <motion.a
                                key={repo.id}
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5, backgroundColor: '#252525' }}
                                style={{
                                    display: 'block',
                                    backgroundColor: '#1a1a1a',
                                    padding: '2rem',
                                    borderRadius: '12px',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    border: '1px solid #333'
                                }}
                            >
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#646cff' }}>{repo.name}</h3>
                                <p style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '1rem', minHeight: '3rem' }}>
                                    {repo.description || 'No description available.'}
                                </p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888' }}>
                                    <span>⭐ {repo.stargazers_count}</span>
                                    <span>🍴 {repo.forks_count}</span>
                                    <span>{repo.language}</span>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                )}
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <a href={`https://github.com/${profile.githubUsername}`} target="_blank" rel="noopener noreferrer" className="btn">
                        View All Repositories
                    </a>
                </div>
            </div>
        </section>
    );
};

export default GitHubRepos;
