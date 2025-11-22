import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubRepos from './components/GitHubRepos';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <GitHubRepos />
      <Contact />
      <footer style={{ textAlign: 'center', padding: '2rem', color: '#666', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} Ahmed Tofaha. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
