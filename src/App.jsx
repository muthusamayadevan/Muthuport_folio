import ProjectCard from './components/ProjectCard.jsx';

const projects = [
  {
    title: 'SmartHire System',
    description:
      'A job dashboard interface for searching and applying to jobs, including saved jobs and application tracking.',
    image: '/images/smarthire.png',
    demoLink: '#',
    codeLink: 'https://github.com/muthusamayadevan'
  },
  {
    title: 'Currency Converter System',
    description: 'A responsive currency conversion tool that calculates exchange rates.',
    image: '/images/currency.png',
    demoLink: '#',
    codeLink: 'https://github.com/muthusamayadevan'
  },
  {
    title: 'CricFit App',
    description: 'A fitness application with cricket-themed UI and workout tracking.',
    image: '/images/cricfit.png',
    demoLink: '#',
    codeLink: 'https://github.com/muthusamayadevan'
  },
  {
    title: 'Blockchain Ticket Verification',
    description: 'A secure ticket verification system using blockchain concepts to prevent fraud.',
    image: '/images/blockchain.png',
    demoLink: '#',
    codeLink: 'https://github.com/muthusamayadevan'
  }
];

function App() {
  return (
    <div className="site-wrapper">
      <header className="hero section" id="home">
        <nav className="top-nav">
          <div className="brand">Muthu Samaya Devan R</div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Freelance & Education Portfolio</p>
          <h1>Hi, I’m Muthu Samaya Devan R.</h1>
          <p className="hero-copy">
            I am a React developer and student at SRM Easwari Engineering College, Chennai. I create polished, professional web apps for clients and projects with a strong focus on responsive design.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View Projects</a>
            <a className="button secondary" href="#contact">Contact Me</a>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="about">
          <div className="section-header">
            <span>About</span>
            <h2>Professional, reliable, and ready to work.</h2>
          </div>
          <div className="section-grid about-grid">
            <div>
              <p>
                I am pursuing my Bachelor of Engineering in Computer Science and Engineering at SRM Easwari Engineering College, Chennai. My studies have deepened my understanding of web development, algorithms, and software design.
              </p>
              <p>
                I enjoy building projects that solve real problems and help clients present their ideas with clean, user-friendly interfaces. I am actively seeking freelance work and educational collaborations.
              </p>
            </div>
            <div className="about-highlight">
              <p><strong>React development for modern web apps</strong></p>
              <p><strong>Responsive experiences for all screen sizes</strong></p>
              <p><strong>GitHub Pages–ready portfolio structure</strong></p>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="skills">
          <div className="section-header">
            <span>Skills</span>
            <h2>What I can do for your next project.</h2>
          </div>
          <div className="skill-grid">
            <div className="skill-card">
              <h3>React</h3>
              <p>Build component-based applications with reusable UI and smooth page flow.</p>
            </div>
            <div className="skill-card">
              <h3>JavaScript</h3>
              <p>Write interactive, client-side features using modern JS best practices.</p>
            </div>
            <div className="skill-card">
              <h3>Web Development</h3>
              <p>Develop clean layouts using responsive design and browser-friendly styling.</p>
            </div>
            <div className="skill-card">
              <h3>Project Implementation</h3>
              <p>Turn project ideas into working apps with real-world value and polish.</p>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <span>Projects</span>
            <h2>Featured work and examples.</h2>
          </div>
          <div className="project-grid">
            <article className="project-card">
              <div className="project-image">SmartHire System</div>
              <div className="project-copy">
                <h3>SmartHire System</h3>
                <p>A job dashboard interface for searching and applying to jobs, including saved jobs and application tracking.</p>
                <div className="project-links">
                  <a href="#">Live Demo</a>
                  <a href="https://github.com/muthusamayadevan" target="_blank" rel="noreferrer">View Code</a>
                </div>
              </div>
            </article>
            <article className="project-card">
              <div className="project-image">Currency Converter</div>
              <div className="project-copy">
                <h3>Currency Converter System</h3>
                <p>A responsive currency conversion tool that calculates exchange rates and simplifies finance-related tasks.</p>
                <div className="project-links">
                  <a href="#">Live Demo</a>
                  <a href="https://github.com/muthusamayadevan" target="_blank" rel="noreferrer">View Code</a>
                </div>
              </div>
            </article>
            <article className="project-card">
              <div className="project-image">CricFit App</div>
              <div className="project-copy">
                <h3>CricFit Fitness App</h3>
                <p>A fitness application with cricket-themed UI and workout tracking to help users stay active.</p>
                <div className="project-links">
                  <a href="#">Live Demo</a>
                  <a href="https://github.com/muthusamayadevan" target="_blank" rel="noreferrer">View Code</a>
                </div>
              </div>
            </article>
            <article className="project-card">
              <div className="project-image">Blockchain Ticket Verification</div>
              <div className="project-copy">
                <h3>Blockchain Ticket Verification</h3>
                <p>A secure ticket verification system using blockchain concepts to prevent fraud and ensure authenticity.</p>
                <div className="project-links">
                  <a href="#">Live Demo</a>
                  <a href="https://github.com/muthusamayadevan" target="_blank" rel="noreferrer">View Code</a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section section-alt" id="education">
          <div className="section-header">
            <span>Education</span>
            <h2>Learning and academic background.</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <h3>Bachelor of Engineering - Computer Science and Engineering</h3>
              <p>SRM Easwari Engineering College • 2024 - 2028</p>
              <p>
                I am pursuing my B.E. degree in Computer Science and Engineering. During my studies, I explored Data Structures and Algorithms, Web Development, and Database Management Systems while working on projects that turned theory into practical solutions.
              </p>
              <p><strong>Grade: 9.3 CGPA</strong></p>
            </div>
            <div className="timeline-item">
              <h3>HSSC - BIO with Maths</h3>
              <p>Jazz Public School, Madurai • 2016 - 2024</p>
              <p>
                I completed my class 12 education under the State board, studying Biology, Physics, Chemistry, Mathematics, and languages. This foundation helped me develop strong analytical and problem-solving skills.
              </p>
              <p><strong>Grade: 93%</strong></p>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section-header">
            <span>Contact</span>
            <h2>Let’s connect and start a project.</h2>
          </div>
          <div className="contact-grid">
            <div>
              <p>
                Ready to discuss a freelance project or educational opportunity? Reach out and I will reply as soon as possible.
              </p>
              <div className="contact-cards">
                <div className="contact-card">
                  <strong>Email</strong>
                  <p><a href="mailto:muthusamayadevan2711@gmail.com">muthusamayadevan2711@gmail.com</a></p>
                </div>
                <div className="contact-card">
                  <strong>Phone</strong>
                  <p><a href="tel:+919342690632">+91 93426 90632</a></p>
                </div>
                <div className="contact-card">
                  <strong>GitHub</strong>
                  <p><a href="https://github.com/muthusamayadevan" target="_blank" rel="noreferrer">github.com/muthusamayadevan</a></p>
                </div>
                <div className="contact-card">
                  <strong>LinkedIn</strong>
                  <p><a href="https://www.linkedin.com/in/muthu-samaya-devan-597149328" target="_blank" rel="noreferrer">linkedin.com/in/muthu-samaya-devan-597149328</a></p>
                </div>
              </div>
            </div>
            <div className="contact-form-card">
              <h3>Resume & project assets</h3>
              <p>
                Download my resume or add your own project screenshots to update this section with real visuals.
              </p>
              <a className="button primary" href="/resume.pdf" download>
                Download Resume
              </a>
              <p className="asset-note">
                To display images, add your project screenshots to `public/images/` and update the project cards.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Muthu Samaya Devan R. Built with React and Vite.</p>
      </footer>
    </div>
  );
}

export default App;
