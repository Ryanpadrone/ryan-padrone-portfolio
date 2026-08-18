import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import {
  Github, Linkedin, Mail, ArrowUpRight, Code2, Cpu, Database,
  Server, BrainCircuit, Activity, X, ArrowLeft, FileText, Trophy, ExternalLink
} from "lucide-react";
import "./styles.css";

const RESUME_URL = "/images/RyanPadrone.pdf";

const PROJECT_LINKS = {
  clusterRepo: "",
  clusterDemo: "",
  mindmapRepo: "https://github.com/NathanGraddon/MindMap/tree/main",
  mindmapDemo: "/images/MindMapDemo.mp4",
  readmissionRepo: "https://github.com/Ryanpadrone/hospital-admissions-ml",
  readmissionDemo: "/images/HospitalReadmissions.mp4"
};

const experience = [
  {
    kicker: "PROFESSIONAL EXPERIENCE",
    title: "Software Engineering Intern",
    org: "RAMP",
    description:
      "Worked with production software and established codebases across backend systems, Java/Spring applications, SQL databases, debugging, testing, and system integration.",
    bullets: [
      "Investigated technical issues across multiple layers of an enterprise software system.",
      "Worked with backend application logic, relational databases, reporting tools, and deployment workflows.",
      "Researched unfamiliar problems, tested solutions, and documented technical findings for real operational environments."
    ],
    tags: ["Java", "Spring", "SQL", "Backend", "Debugging", "Testing"],
    icon: "database"
  },
  {
    kicker: "UNDERGRADUATE RESEARCH",
    title: "GPU Compiler Testing",
    org: "University of Delaware",
    description:
      "Research focused on validating GPU compiler behavior for parallel-computing workloads, with an emphasis on correctness, portability, and lower-level software behavior.",
    bullets: [
      "Developed and evaluated tests designed to expose unexpected compiler or runtime behavior.",
      "Worked at the boundary between software, compilers, parallel computing, and hardware.",
      "Built experience debugging systems where correctness, portability, and performance are critical."
    ],
    tags: ["C/C++", "Compilers", "GPU Computing", "Parallel Computing", "Testing"],
    icon: "cpu",
    award: "3rd Place — 2026 VIP Showcase",
    awardDetail: "22 competing teams"
  }
];

const projects = [
  {
    number: "01",
    title: "Raspberry Pi Compute Cluster",
    subtitle: "Systems / Infrastructure",
    image: "/images/compute-cluster.jpeg",
    imageAlt: "Raspberry Pi compute cluster project placeholder",
    description:
      "Built and configured a small-scale compute cluster to explore workload scheduling, distributed infrastructure, and Linux system administration.",
    overview:
      "I built this project to get hands-on experience with the infrastructure concepts behind high-performance and distributed computing rather than only studying them conceptually.",
    built: [
      "Configured multiple Raspberry Pi nodes as a coordinated Linux cluster.",
      "Set up Slurm to explore workload scheduling across nodes.",
      "Worked with Lustre and distributed-storage concepts as part of the cluster environment."
    ],
    challenges: [
      "Getting multiple machines to behave as one coordinated system.",
      "Troubleshooting node communication and configuration issues.",
      "Understanding how scheduling and shared infrastructure affect workloads across a cluster."
    ],
    learned:
      "This project gave me practical exposure to Linux administration, cluster configuration, workload scheduling, and the kind of debugging required when a problem can exist across multiple networked machines.",
    tags: ["Linux", "Slurm", "Lustre", "Raspberry Pi", "HPC"],
    icon: "server",
    featured: true,
    repoUrl: PROJECT_LINKS.clusterRepo,
    demoUrl: PROJECT_LINKS.clusterDemo
  },
  {
    number: "02",
    title: "MindMap",
    subtitle: "Full-Stack Application",
    image: "/images/mind-map-example.jpeg",
    imageAlt: "MindMap project screenshot placeholder",
    description:
      "Developed a modern full-stack application combining a typed frontend, Python API layer, persistent data, authentication, and AI-assisted functionality.",
    overview:
      "MindMap gave me experience connecting several application layers into one cohesive product, from the user-facing interface to API logic, persistence, authentication, and AI-powered features.",
    built: [
      "Built the frontend with Next.js and TypeScript.",
      "Used FastAPI for backend services.",
      "Used Supabase for persistence and authentication.",
      "Integrated AI-generated recommendations into the application workflow."
    ],
    challenges: [
      "Keeping data and application state consistent across the frontend, API, and database.",
      "Designing clean boundaries between client-side functionality and backend services.",
      "Integrating AI-generated output into a predictable application experience."
    ],
    learned:
      "The project strengthened my understanding of full-stack architecture and how frontend, backend, database, authentication, and external services need to work together reliably.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Supabase", "AI"],
    icon: "brain",
    repoUrl: PROJECT_LINKS.mindmapRepo,
    demoUrl: PROJECT_LINKS.mindmapDemo
  },
  {
    number: "03",
    title: "Hospital Readmission Prediction",
    subtitle: "Machine Learning / Data",
    image: "/images/readmission.jpeg",
    imageAlt: "Hospital readmission project visualization placeholder",
    description:
      "Built a machine-learning workflow around a large clinical dataset to explore prediction, feature preparation, model evaluation, and real-world data challenges.",
    overview:
      "This project focused on taking a large real-world dataset through the machine-learning workflow rather than treating model training as an isolated step.",
    built: [
      "Worked with a dataset containing more than 100,000 patient encounters.",
      "Prepared and transformed data for modeling.",
      "Trained and evaluated predictive approaches for hospital readmission."
    ],
    challenges: [
      "Working with noisy, high-dimensional real-world data.",
      "Choosing useful inputs while avoiding misleading conclusions from raw features.",
      "Evaluating model performance beyond simply producing a prediction."
    ],
    learned:
      "The project helped me understand how much of practical machine learning depends on data preparation, evaluation, and careful interpretation rather than only choosing an algorithm.",
    tags: ["Python", "Machine Learning", "Data Analysis", "Model Evaluation"],
    icon: "activity",
    repoUrl: PROJECT_LINKS.readmissionRepo,
    demoUrl: PROJECT_LINKS.readmissionDemo
  }
];

const skills = [
  ["Languages", "Java, Python, C++, JavaScript, SQL"],
  ["Backend", "Spring, Node.js, REST APIs, relational databases"],
  ["Systems", "Linux, compilers, parallel computing, distributed systems concepts"],
  ["Frontend", "React, Next.js, TypeScript, modern JavaScript"],
  ["Engineering", "Debugging, testing, system integration, Git"],
  ["Interests", "Backend systems, infrastructure, compilers, performance"]
];

const iconFor = (name) => {
  const props = { size: 24, strokeWidth: 1.8 };
  if (name === "cpu") return <Cpu {...props} />;
  if (name === "server") return <Server {...props} />;
  if (name === "brain") return <BrainCircuit {...props} />;
  if (name === "activity") return <Activity {...props} />;
  return <Database {...props} />;
};

function ProjectLinks({ project, compact = false }) {
  if (!project.repoUrl && !project.demoUrl) return null;

  return (
    <div className={`projectLinks ${compact ? "projectLinksCompact" : ""}`}>
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
          <Github size={16}/> Repository
        </a>
      )}
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
          <ExternalLink size={16}/> Live Demo
        </a>
      )}
    </div>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    document.body.style.overflow = activeProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveProject(null);setActiveImage(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#top">RP</a>
        <div className="navlinks">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main id="top">
        <section className="hero section">
          <div className="eyebrow">SOFTWARE ENGINEERING • SYSTEMS • BACKEND</div>
          <h1>Ryan Padrone</h1>
          <p className="lede">
            Computer Science student building reliable software and exploring the systems underneath it.
            I’m especially interested in backend engineering, compilers, infrastructure, and software that
            has to work correctly under real constraints.
          </p>

          <div className="ctaRow">
            <a className="button primary" href="#experience">
              View my work <ArrowUpRight size={17}/>
            </a>
            {RESUME_URL && (
              <a className="button ghost" href={RESUME_URL} target="_blank" rel="noreferrer">
                <FileText size={17}/> Resume
              </a>
            )}
            <a className="button ghost" href="https://github.com/Ryanpadrone" target="_blank" rel="noreferrer">
              <Github size={17}/> GitHub
            </a>
            <a className="button ghost" href="https://www.linkedin.com/in/ryan-padrone-42a54a299/" target="_blank" rel="noreferrer">
              <Linkedin size={17}/> LinkedIn
            </a>
          </div>

          <div className="heroStats">
            <div><span>Focus</span><strong>Backend + Systems</strong></div>
            <div><span>Research</span><strong>GPU Compilers</strong></div>
            <div><span>Experience</span><strong>Production Software</strong></div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="sectionHead">
            <span>01</span>
            <div>
              <div className="sectionLabel">EXPERIENCE</div>
              <h2>Software Engineering & Research</h2>
            </div>
          </div>

          <div className="workGrid">
            {experience.map((item) => (
              <article className="card experienceCard" key={item.title}>
                <div className="cardTop">
                  <div className="iconBox">{iconFor(item.icon)}</div>
                  <div className="kicker">{item.kicker}</div>
                </div>

                <h3>{item.title}</h3>
                <div className="org">{item.org}</div>

                {item.award && (
                  <div className="awardBadge">
                    <div className="awardIcon"><Trophy size={17}/></div>
                    <div>
                      <strong>{item.award}</strong>
                      <span>{item.awardDetail}</span>
                    </div>
                  </div>
                )}

                <p>{item.description}</p>

                <ul>
                  {item.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>

                <div className="tags">
                  {item.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projectsSection" id="projects">
          <div className="sectionHead">
            <span>02</span>
            <div>
              <div className="sectionLabel">FEATURED PROJECTS</div>
              <h2>Selected Technical Projects</h2>
            </div>
          </div>

          <div className="projectGrid">
            {projects.map((project) => (
              <article
                className={`projectCard ${project.featured ? "projectFeatured" : ""}`}
                key={project.title}
                role="button"
                tabIndex={0}
                onClick={() => setActiveProject(project)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") setActiveProject(project);
                }}
              >
                <div
                  className="projectImageWrap"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage({
                      src: project.image,
                      alt: project.imageAlt,
                      title: project.title
                    });
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="projectImage"
                  />
                  <div className="projectImageShade"/>
                </div>

                <div className="projectBody">
                  <div className="projectHeader">
                    <div className="iconBox projectIcon">{iconFor(project.icon)}</div>
                    <span className="projectNumber">{project.number}</span>
                  </div>

                  <div className="projectMeta">{project.subtitle}</div>
                  <h3>{project.title}</h3>
                  <p className="projectDescription">{project.description}</p>

                  <div className="projectDivider" />

                  <div className="projectPreview">
                    <span>View technical case study</span>
                    <ArrowUpRight size={17}/>
                  </div>

                  <ProjectLinks project={project} compact />

                  <div className="tags projectTags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="sectionHead">
            <span>03</span>
            <div>
              <div className="sectionLabel">TECHNICAL TOOLKIT</div>
              <h2>Skills & Technologies</h2>
            </div>
          </div>

          <div className="skillsPanel">
            <div className="skillsIntro">
              <Code2 size={30}/>
              <div>
                <h3>Engineering mindset</h3>
                <p>
                  I like learning unfamiliar systems quickly, tracing problems to their source,
                  and turning vague technical issues into concrete fixes.
                </p>
              </div>
            </div>

            <div className="skillRows">
              {skills.map(([label, value]) => (
                <div className="skillRow" key={label}>
                  <strong>{label}</strong>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="sectionHead">
            <span>04</span>
            <div>
              <div className="sectionLabel">CONTACT</div>
              <h2>Let’s build something difficult.</h2>
            </div>
          </div>

          <p>
            I’m interested in software engineering opportunities involving backend systems,
            infrastructure, compilers, performance, and technically demanding products.
          </p>

          <div className="ctaRow">
            <a className="button primary" href="mailto:ryn@udel.edu">
              <Mail size={17}/> Email me
            </a>
            {RESUME_URL && (
              <a className="button ghost" href={RESUME_URL} target="_blank" rel="noreferrer">
                <FileText size={17}/> Resume
              </a>
            )}
            <a className="button ghost" href="https://github.com/Ryanpadrone" target="_blank" rel="noreferrer">
              <Github size={17}/> GitHub
            </a>
            <a className="button ghost" href="https://www.linkedin.com/in/ryan-padrone-42a54a299/" target="_blank" rel="noreferrer">
              <Linkedin size={17}/> LinkedIn
            </a>
          </div>
        </section>
      </main>

      {activeProject && (
        <div
          className="caseStudyBackdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <article className="caseStudy" aria-modal="true" role="dialog">
            <div className="caseStudyTopbar">
              <button className="caseStudyBack" onClick={() => setActiveProject(null)}>
                <ArrowLeft size={17}/> Back to projects
              </button>
              <button
                className="caseStudyClose"
                onClick={() => setActiveProject(null)}
                aria-label="Close project case study"
              >
                <X size={20}/>
              </button>
            </div>

            <div className="caseStudyImage">
              <img src={activeProject.image} alt={activeProject.imageAlt}/>
            </div>

            <div className="caseStudyHero">
              <div className="caseStudyIcon">{iconFor(activeProject.icon)}</div>
              <div className="projectMeta">{activeProject.subtitle}</div>
              <h2>{activeProject.title}</h2>
              <p>{activeProject.description}</p>

              <ProjectLinks project={activeProject} />

              <div className="tags">
                {activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>

            <div className="caseStudyContent">
              <section className="caseStudySection">
                <div className="caseStudyLabel">01 — OVERVIEW</div>
                <p>{activeProject.overview}</p>
              </section>

              <section className="caseStudySection">
                <div className="caseStudyLabel">02 — WHAT I BUILT</div>
                <ul>
                  {activeProject.built.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>

              <section className="caseStudySection">
                <div className="caseStudyLabel">03 — TECHNICAL CHALLENGES</div>
                <ul>
                  {activeProject.challenges.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>

              <section className="caseStudySection caseStudyLearned">
                <div className="caseStudyLabel">04 — WHAT I LEARNED</div>
                <p>{activeProject.learned}</p>
              </section>
            </div>
          </article>
        </div>
      )}
      {activeImage && (
        <div
          className="imageLightbox"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="imageLightboxClose"
            onClick={() => setActiveImage(null)}
            aria-label="Close image"
          >
            <X size={22} />
          </button>

          <div
            className="imageLightboxContent"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
            />

            <div className="imageLightboxCaption">
              {activeImage.title}
            </div>
          </div>
        </div>
      )}
      <footer>
        <span>© 2026 Ryan Padrone</span>
        <span>Built with React + Vite</span>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
