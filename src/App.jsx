
import { useState } from 'react'
import {
  Code2,
  Mail,
  ArrowUpRight,
  ArrowDown,
  MapPin,
  Menu,
  X,
  GraduationCap,
  Briefcase,
  Award
} from 'lucide-react'
import './App.css'

const profile = {
  name: 'Safeen Ahmed',
  email: 'safeenahmed81@gmail.com',
  github: 'https://github.com/Safeen-Ahmed',
  linkedin: 'https://www.linkedin.com/in/safeen-ahmed/',
  resume: '/Safeen-Ahmed-Resume.pdf'
}

const navLinks = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Education', '#education'],
  ['Contact', '#contact']
]

const projects = [
  {
    title: 'OpsPilot AI',
    category: 'Agentic AI & Automation',
    images: ['/projects/opspilot.png'],
    description:
      'An incident investigation assistant that monitors application logs and turns recurring errors into reports for human review.',
    highlights: [
      'Detects new failures and groups recurring errors',
      'Links probable causes to evidence from the logs',
      'Suggests investigation steps for each incident',
      'Tracks incident history and severity in a Streamlit dashboard'
    ],
    technologies: [
      'Python', 'LangChain', 'Gemini',
      'Streamlit', 'SQLite', 'Pytest'
    ],
    github: 'https://github.com/Safeen-Ahmed/OpsPilot-AI'
  },
  {
    title: 'FinSight – Financial Budgeting & Forecasting',
    category: 'Financial Analytics & Business Intelligence',
    images: ['/projects/finsight.png'],
    description:
      'An Excel dashboard that compares budgets with actual results and explores how changes in revenue and expenses affect operating profit.',
    highlights: [
      'Analysed 36 months of revenue and expenses',
      'Forecast 12 months of revenue and expenses using ETS',
      'Compared best, base and worst cases against break-even targets',
      'Added department, quarter and year filters for expense analysis'
    ],
    technologies: [
      'Microsoft Excel', 'Power Query', 'PivotTables',
      'ETS Forecasting', 'Financial Modelling'
    ],
    github: 'https://github.com/Safeen-Ahmed/FinSight-Financial-Budgeting-Forecasting'
  },
  {
    title: 'E-Commerce Sales & Customer Analytics',
    category: 'Data Analytics & Business Intelligence',
    images: ['/projects/ecommerce.png'],
    description:
      'An end-to-end retail analytics project involving data cleaning, SQL analysis, customer behaviour analysis and interactive Power BI reporting.',
    highlights: [
      '541,909 retail records processed',
      '392,692 valid purchase records',
      '£8.89M in retained purchase revenue',
      '8 SQL queries and 5 dashboard KPIs'
    ],
    technologies: [
      'Python', 'Pandas', 'SQL',
      'Power BI', 'DAX', 'SQLite'
    ],
    github: 'https://github.com/Safeen-Ahmed/ecommerce-sales-analytics'
  },
  {
    title: 'ZYN Culture',
    category: 'Frontend Web Development',
    images: [
      '/projects/zyn-culture.png',
      '/projects/zyn-products.png'
    ],
    description:
      'A responsive e-commerce frontend developed in collaboration with a client, focusing on usability, modern design and mobile compatibility.',
    highlights: [
      'Client-based website development',
      'Responsive product layouts',
      'Modern storefront and navigation',
      'AI-assisted frontend development'
    ],
    technologies: [
      'HTML', 'CSS', 'Responsive Design',
      'AI-Assisted Development'
    ],
    website: 'https://zynculturee.in/'
  }
]

const skills = [
  {
    title: 'Programming Languages',
    items: ['Python', 'Java', 'SQL']
  },
  {
    title: 'Generative AI',
    items: [
      'LangChain', 'Gemini API', 'Agentic AI',
      'LlamaIndex', 'RAG', 'Docling', 'Ragas'
    ]
  },
  {
    title: 'Data Analytics & BI',
    items: [
      'Pandas', 'Matplotlib', 'Seaborn',
      'Microsoft Excel', 'Power BI', 'DAX'
    ]
  },
  {
    title: 'Web Development',
    items: [
      'HTML', 'CSS', 'React.js', 'Node.js',
      'Express.js', 'FastAPI', 'REST APIs'
    ]
  },
  {
    title: 'Databases',
    items: [
      'MySQL', 'SQLite', 'MongoDB',
      'Qdrant', 'Pinecone'
    ]
  },
  {
    title: 'Developer Tools',
    items: [
      'VS Code', 'Android Studio',
      'Linux', 'Git', 'GitHub'
    ]
  },
  {
    title: 'Core Computer Science',
    items: [
      'OOP', 'DBMS',
      'Operating Systems', 'Computer Networks'
    ]
  }
]

const experiences = [
  {
    role: 'Walmart Resolution Co-ordinator',
    company: 'Alorica — Walmart Process',
    period: 'Present',
    points: [
      'Investigate and resolve customer escalations involving orders, payments, refunds and returns.',
      'Analyse customer information and transaction records to identify discrepancies.',
      'Maintain accurate case documentation while following operational and confidentiality guidelines.',
      'Coordinate with internal teams to resolve complex customer concerns.',
      'Manage multiple cases while maintaining service quality and operational efficiency.'
    ]
  },
  {
    role: 'Research and Developer Intern — Gen AI Models',
    company: 'Opti Exacta Labs',
    period: 'July 2026 – October 2026',
    points: [
      'Researched Generative AI solutions and optimised prompts for response accuracy and consistency.',
      'Evaluated model outputs, identified failure patterns and refined AI workflows.',
      'Contributed to AI solutions supporting facial recognition systems for Indian Railways.'
    ]
  },
  {
    role: 'Android App Development Intern — Generative AI',
    company: 'MindMatrix.io',
    period: 'February 2026 – May 2026',
    points: [
      'Developed Android application features integrated with Generative AI models.',
      'Tested application functionality, debugged defects and maintained technical documentation.',
      'Collaborated with cross-functional teams in structured development cycles.'
    ]
  }
]

const certifications = [
  ['Power BI for Data Analytics', 'Simplilearn'],
  ['Microsoft Excel', 'Simplilearn'],
  ['Data Science with Python', 'Coursera'],
  ['SQL for Data Analysis', 'Udemy']
]

function SectionHeading({ number, label, title }) {
  return (
    <>
      <p className="section-label">
        {number} / {label}
      </p>
      <h2 className="section-title">{title}</h2>
    </>
  )
}

function SocialLinks() {
  return (
    <div className="professional-links">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Code2 size={19} />
        GitHub
        <ArrowUpRight size={14} />
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="linkedin-symbol">in</span>
        LinkedIn
        <ArrowUpRight size={14} />
      </a>

      <a href={`mailto:${profile.email}`}>
        <Mail size={19} />
        Email
      </a>
    </div>
  )
}

function ResumeButtons() {
  return (
    <div className="resume-container">
      <a
        href={profile.resume}
        download
        className="resume-button"
      >
        Download Resume
        <ArrowDown size={17} />
      </a>

      <a
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-view"
      >
        View Resume
        <ArrowUpRight size={17} />
      </a>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            SA<span>.</span>
          </a>

          <nav
            className={
              menuOpen ? 'nav-links active' : 'nav-links'
            }
          >
            {navLinks.map(([name, href]) => (
              <a
                key={name}
                href={href}
                onClick={() => setMenuOpen(false)}
              >
                {name}
              </a>
            ))}
          </nav>

          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* HERO */}

        <section id="home" className="hero">
          <div className="hero-content">

            <div className="location">
              <MapPin size={15} />
              Bengaluru, India
            </div>

            <p className="hero-intro">HELLO, I'M</p>

            <h1>{profile.name}<span>.</span></h1>

            <h2>
              AI & Software Developer
              <br />
              Data Analytics Enthusiast
            </h2>

            <p className="hero-description">
              Building intelligent applications,
              transforming data into meaningful insights,
              and developing practical software solutions
              for real-world challenges.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work
                <ArrowDown size={17} />
              </a>

              <a href="#contact" className="secondary-button">
                Get in Touch
                <ArrowUpRight size={17} />
              </a>
            </div>

            <ResumeButtons />

            <SocialLinks />

          </div>

          <div className="hero-footer">
            <span>ENGINEERING · INNOVATION · TECHNOLOGY</span>
            <span>PORTFOLIO / 2026</span>
          </div>
        </section>

        {/* ABOUT */}

        <section id="about" className="content-section">
          <SectionHeading
            number="01"
            label="INTRODUCTION"
            title="About Me."
          />

          <div className="about-grid">
            <div className="about-description">
              <p>
                I am a Computer Science Engineering
                (Data Science) candidate with hands-on
                experience in Generative AI, software
                development and data analytics.
              </p>

              <p>
                My interests lie in building intelligent
                applications, automating complex workflows
                and transforming raw data into meaningful
                business insights.
              </p>

              <p>
                Through professional experience, technical
                internships and personal projects, I explore
                how technology can solve practical
                real-world challenges.
              </p>
            </div>

            <div className="about-stats">
              {[
                ['8.4', 'Academic CGPA'],
                [projects.length, 'Featured Projects'],
                ['2', 'Technical Internships'],
                ['2026', 'Engineering Batch']
              ].map(([value, label]) => (
                <div className="stat-card" key={label}>
                  <h3>{value}</h3>
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="content-section">
          <SectionHeading
            number="02"
            label="SELECTED WORK"
            title="Featured Projects."
          />

          <p className="section-description">
            A selection of practical projects across
            artificial intelligence, data analytics
            and web development.
          </p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="project-card"
              >
                <div className="project-gallery">
                  {project.images.map((image, imageIndex) => (
                    <a
                      key={image}
                      href={image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-image"
                    >
                      <img
                        src={image}
                        alt={`${project.title} preview ${imageIndex + 1}`}
                        loading="lazy"
                      />

                      <span className="image-preview-label">
                        View Screenshot
                        <ArrowUpRight size={14} />
                      </span>
                    </a>
                  ))}
                </div>

                <div className="project-content">
                  <p className="project-category">
                    0{index + 1} / {project.category}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul className="project-highlights">
                    {project.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="technology-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">

                    {project.github && (
                      <a
                        className="project-action-button"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Code2 size={17} />
                        View on GitHub
                        <ArrowUpRight size={15} />
                      </a>
                    )}

                    {project.website && (
                      <a
                        className="project-action-button"
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Live Website
                        <ArrowUpRight size={17} />
                      </a>
                    )}

                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}

        <section id="skills" className="content-section">
          <SectionHeading
            number="03"
            label="TECHNICAL EXPERTISE"
            title="Technical Skills."
          />

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <Code2 size={23} />
                <h3>{skill.title}</h3>

                <div className="technology-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}

        <section id="experience" className="content-section">
          <SectionHeading
            number="04"
            label="CAREER JOURNEY"
            title="Professional Experience."
          />

          <div className="timeline">
            {experiences.map((experience) => (
              <article
                className="timeline-item"
                key={experience.company}
              >
                <div className="timeline-icon">
                  <Briefcase size={19} />
                </div>

                <div className="timeline-content">
                  <p className="experience-period">
                    {experience.period}
                  </p>

                  <h3>{experience.role}</h3>
                  <h4>{experience.company}</h4>

                  <ul>
                    {experience.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}

        <section id="education" className="content-section">
          <SectionHeading
            number="05"
            label="ACADEMIC BACKGROUND"
            title="Education."
          />

          <div className="education-card">
            <GraduationCap size={34} />

            <div>
              <p className="experience-period">
                2022 – 2026
              </p>

              <h3>Atria Institute of Technology</h3>

              <p>
                Bachelor of Engineering — Computer Science
                Engineering (Data Science)
              </p>

              <p>Bengaluru, Karnataka</p>

              <strong>CGPA: 8.4 / 10</strong>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section
          id="certifications"
          className="content-section"
        >
          <SectionHeading
            number="06"
            label="CONTINUOUS LEARNING"
            title="Certifications."
          />

          <div className="certifications-grid">
            {certifications.map(([name, provider]) => (
              <article
                className="certificate-card"
                key={name}
              >
                <Award size={25} />

                <div>
                  <h3>{name}</h3>
                  <p>{provider}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section id="contact" className="contact-section">
          <p className="section-label">
            07 / GET IN TOUCH
          </p>

          <h2>Let's Connect.</h2>

          <p>
            Open to career opportunities, technical
            collaborations and conversations about
            artificial intelligence, data analytics
            and software development.
          </p>

          <div className="hero-buttons">
            <a
              href={`mailto:${profile.email}`}
              className="primary-button"
            >
              <Mail size={18} />
              Email Me
              <ArrowUpRight size={16} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              Connect on LinkedIn
              <ArrowUpRight size={16} />
            </a>
          </div>

          <SocialLinks />

          <ResumeButtons />

          <p className="contact-email">
            {profile.email}
          </p>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        <p>© 2026 Safeen Ahmed. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  )
}

export default App
