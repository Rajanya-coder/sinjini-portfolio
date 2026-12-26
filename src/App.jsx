import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { NavLink, Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BrainCircuit, BriefcaseBusiness,
  CheckCircle2, ChevronRight, Code2, Database, Download, ExternalLink, Github,
  GraduationCap, Linkedin, Mail, Menu, Moon, Sun, X, ChartNoAxesCombined,
  FileText, Layers3, Sparkles, Target, Wrench
} from "lucide-react";

const ThemeContext = createContext(null);
const useTheme = () => useContext(ThemeContext);

const projects = [
  {
    slug: "tea-sales-forecasting",
    number: "01",
    title: "Tea Sales Forecasting & Business Intelligence",
    category: "Forecasting · Business Intelligence",
    description: "An end-to-end solution combining historical sales analysis, machine-learning forecasting and an interactive Power BI dashboard.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Power BI"],
    icon: BarChart3,
    tone: "lavender",
    coverImage: "/internship-sales-analysis.webp",
    gallery: [
      { src: "/internship-forecast.webp", title: "Future sales forecast", text: "A view comparing historical sales with forecast values, alongside summary forecast indicators." },
      { src: "/internship-sales-analysis.webp", title: "Sales analysis dashboard", text: "A dashboard bringing together grade-wise sales, sale-type analysis, average-price buckets, monthly price trends and customer analysis." },
      { src: "/internship-production-analysis.webp", title: "Production analysis", text: "Monthly and garden-wise production views, production by grade, and production-versus-sales comparisons." },
      { src: "/internship-production-sales-mis.webp", title: "Production & sales MIS", text: "A consolidated view of production and sales indicators, including garden performance and auction-centre analysis." }
    ],
    overview: "Developed during a three-month Data Analysis Internship at Apeejay Surrendra Group. The work involved cleaning and merging historical sales data, exploring patterns across tea grades, gardens, auction centres and monthly periods, then building forecasting models and a KPI dashboard.",
    details: [
      "Cleaned, merged and analysed historical sales data using Pandas and NumPy.",
      "Performed exploratory data analysis to identify trends across multiple business dimensions.",
      "Engineered time-series features including lag variables, rolling averages and seasonal indicators.",
      "Trained and evaluated Linear Regression and Random Forest models using RMSE.",
      "Created an interactive Power BI dashboard with KPIs, year-on-year comparisons, monthly trends and forecasts."
    ],
    result: "Sales quantity and revenue forecasts, supported by an interactive business intelligence dashboard.",
    repo: ""
  },
  {
    slug: "wine-quality-prediction",
    number: "02",
    title: "Wine Quality Prediction",
    category: "Machine Learning · Classification",
    description: "A multi-model classification project exploring wine-quality prediction and comparing model performance.",
    stack: ["Python", "Scikit-learn", "SVM", "XGBoost"],
    icon: BrainCircuit,
    tone: "peach",
    coverImage: "/wine-feature-distributions.webp",
    gallery: [
      { src: "/wine-feature-distributions.webp", title: "Feature distributions", text: "Histograms used during exploratory data analysis to inspect the distributions of the wine dataset's physicochemical features and quality labels." },
      { src: "/wine-alcohol-quality.webp", title: "Alcohol across quality ratings", text: "A plot comparing alcohol values across the different wine-quality ratings in the dataset." },
      { src: "/wine-confusion-matrix.webp", title: "Classification confusion matrix", text: "A comparison of the model's predicted class labels with the true labels on the displayed evaluation set." }
    ],
    overview: "An exploratory machine-learning project involving data analysis, preprocessing and comparison of several classification algorithms to predict wine quality.",
    details: [
      "Performed exploratory data analysis using feature-distribution histograms and plots comparing alcohol values across quality ratings.",
      "Handled missing values, encoded categorical features and applied MinMaxScaler normalization.",
      "Trained and compared Logistic Regression, Support Vector Machine and XGBoost classifiers.",
      "Evaluated performance using ROC-AUC scores, confusion matrices and classification reports."
    ],
    result: "Reported 80%+ validation accuracy, with XGBoost identified as the best-performing model.",
    repo: "https://github.com/Sinjini09-coder/WINEQUALITYPREDICTION"
  },
  {
    slug: "credit-card-fraud-detection",
    number: "03",
    title: "Credit Card Fraud Detection",
    category: "Machine Learning · Imbalanced Classification",
    description: "A fraud-detection model focused on handling severe class imbalance and balancing precision with recall.",
    stack: ["Python", "Machine Learning", "SMOTE", "Model Evaluation"],
    icon: Target,
    tone: "mint",
    coverImage: "/fraud-confusion-matrix.webp",
    gallery: [
      { src: "/fraud-correlation-heatmap.webp", title: "Feature correlation heatmap", text: "A correlation view of transaction time, anonymised V1–V28 features, amount and the target class." },
      { src: "/fraud-confusion-matrix.webp", title: "Fraud detection confusion matrix", text: "On the displayed evaluation set, the matrix shows 56,862 normal transactions and 77 fraudulent transactions correctly classified, alongside 2 false alarms and 21 missed fraud cases." }
    ],
    overview: "A classification project using a highly imbalanced transaction dataset. The focus was on improving fraud detection reliability while controlling false positives.",
    details: [
      "Worked with a dataset of more than 280,000 transactions and a fraud rate below 0.1%.",
      "Addressed class imbalance using SMOTE and threshold tuning.",
      "Considered the precision-recall trade-off to reduce false alarms while maintaining detection.",
      "Visualized results using a confusion matrix and heatmaps."
    ],
    result: "Reported 98% precision and an 88% F1-score.",
    repo: "https://github.com/Sinjini09-coder/CREDITCARDFRAUDDETECTION"
  }
];

const skills = [
  { title: "Programming", icon: Code2, items: ["Python", "SQL", "Java", "C", "C++"] },
  { title: "Data Analysis", icon: ChartNoAxesCombined, items: ["Pandas", "NumPy", "EDA", "Data Cleaning", "Feature Engineering"] },
  { title: "Machine Learning", icon: BrainCircuit, items: ["Scikit-learn", "Linear Regression", "Random Forest", "Classification", "XGBoost"] },
  { title: "BI & Databases", icon: Database, items: ["Power BI", "MySQL", "SQL Queries", "Dashboard Development", "KPI Reporting"] },
  { title: "Development", icon: Layers3, items: ["Spring Boot", "Spring MVC", "REST APIs", "HTML", "CSS", "JavaScript"] },
  { title: "Tools", icon: Wrench, items: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Maven", "Docker (Basic)", "AWS"] }
];

function PageTransition({ children }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: "easeOut" }}>
        {children}
      </motion.main>
    </AnimatePresence>
  );
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const links = [{ to: "/", label: "Home" }, { to: "/about", label: "About" }, { to: "/projects", label: "Projects" }, { to: "/experience", label: "Experience" }, { to: "/certifications", label: "Certifications" }, { to: "/contact", label: "Contact" }];
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="nav-shell glass">
        <Link to="/" className="brand" onClick={close}><span className="brand-mark">S.</span><span>Sinjini Rajguru</span></Link>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={close}>{link.label}</NavLink>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">{theme === "light" ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <a className="button button-small button-primary nav-resume" href="/resume.pdf" download><Download size={15}/> Resume</a>
          <button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return <footer className="footer"><div><span className="brand-mark small">S.</span></div><span>© {new Date().getFullYear()} Sinjini Rajguru</span><Link to="/contact">Say hello <ArrowUpRight size={14}/></Link></footer>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function ProfilePhoto({ large = false }) {
  return <div className={large ? "portrait portrait-large" : "portrait"}>
    <img src="/profile.png" alt="Portrait of Sinjini Rajguru" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "grid"; }}/>
    <div className="portrait-fallback"><span>SR</span><small>Add profile.jpg</small></div>
    <span className="portrait-sparkle"><Sparkles size={18}/></span>
  </div>;
}

function ProjectVisual({ project, compact = false }) {
  const Icon = project.icon;
  return <div className={`project-visual ${project.tone} ${compact ? "compact" : ""} ${project.coverImage ? "has-project-image" : ""}`}>
    {project.coverImage ? <img className="project-cover-image" src={project.coverImage} alt={`${project.title} preview`} loading="lazy"/> : <>
      <div className="visual-top"><span className="visual-dot"/><span className="visual-dot"/><span className="visual-dot"/><span className="visual-label">PROJECT / {project.number}</span></div>
      <div className="visual-content"><div className="visual-icon"><Icon size={compact ? 23 : 30}/></div><div className="fake-chart"><span style={{height:"34%"}}/><span style={{height:"58%"}}/><span style={{height:"45%"}}/><span style={{height:"82%"}}/><span style={{height:"67%"}}/><span style={{height:"96%"}}/></div><div className="visual-caption"><b>{project.title}</b><span>{project.category}</span></div></div>
      <div className="visual-orb"/>
    </>}
  </div>;
}

function ProjectCard({ project }) {
  return <motion.article className="project-card glass" whileHover={{ y: -7 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
    <Link to={`/projects/${project.slug}`} className="project-card-link" aria-label={`View ${project.title}`}>
      <ProjectVisual project={project}/>
      <div className="project-card-body"><div className="card-kicker"><span>{project.number} </span><ArrowUpRight size={17}/></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.slice(0,4).map(s => <span className="tag" key={s}>{s}</span>)}</div><span className="text-link">Explore project <ArrowRight size={15}/></span></div>
    </Link>
  </motion.article>;
}

function Home() {
  return <>
    <section className="hero page-wrap">
      <div className="hero-copy">
        <motion.div className="availability" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span className="availability-dot"/> DATA, INSIGHTS & INTELLIGENT SYSTEMS</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>Turning data into <em>meaningful</em> decisions.</motion.h1>
        <motion.p className="hero-intro" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>I'm <strong>Sinjini Rajguru</strong> — a Computer Science graduate with hands-on experience in data analytics, Python and machine learning. I enjoy finding patterns, building models and making information easier to understand.</motion.p>
        <motion.div className="hero-buttons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}><Link to="/projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></Link><Link to="/contact" className="button button-ghost">Get in touch <ArrowRight size={16}/></Link></motion.div>
        <div className="social-row"><a href="https://github.com/Sinjini09-coder" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://linkedin.com/in/sinjini-rajguru-376081286" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="mailto:sinjrajguruofficial26@gmail.com"><Mail size={17}/> Email</a></div>
      </div>
      <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6 }}>
        <div className="hero-blob blob-one"/><div className="hero-blob blob-two"/>
        <div className="hero-photo-card glass"><ProfilePhoto large/><div className="photo-caption"><span>HELLO, I'M SINJINI</span><b>Curious mind. Analytical approach.</b></div></div>
        <div className="float-card float-card-top glass"><span className="float-icon"><BarChart3 size={17}/></span><div><b>Data to insight</b><small>One question at a time</small></div></div>
        <div className="float-card float-card-bottom glass"><span className="float-icon purple"><BrainCircuit size={17}/></span><div><b>Machine learning</b><small>Build · Evaluate · Improve</small></div></div>
      </motion.div>
      <a className="scroll-cue" href="#featured"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>
    <section className="section page-wrap" id="featured"><SectionHeading eyebrow="A FEW THINGS I'VE WORKED ON" title="Selected work" text="A look at the projects where I explore data, test ideas and turn analysis into something useful."/><div className="project-grid">{projects.map(p => <ProjectCard key={p.slug} project={p}/>)}</div><div className="center-action"><Link to="/projects" className="button button-ghost">View all projects <ArrowRight size={16}/></Link></div></section>
    <section className="mini-about page-wrap"><div className="mini-about-card glass"><div className="mini-about-icon"><Sparkles/></div><div><span className="eyebrow">A LITTLE ABOUT ME</span><h2>Curiosity is where good analysis begins.</h2><p>From exploring datasets to building forecasting models, I like connecting technical work with the questions it can help answer.</p><Link to="/about" className="text-link">More about me <ArrowRight size={15}/></Link></div><div className="mini-stat"><strong>8.30</strong><span>B.Tech CGPA</span><small>Computer Science & Technology</small></div></div></section>
    <section className="cta-section page-wrap"><div className="cta-card glass"><span className="eyebrow">HAVE A QUESTION OR OPPORTUNITY?</span><h2>Let's make something<br/><em>meaningful</em> with data.</h2><Link to="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={17}/></Link><div className="cta-decoration"><Sparkles size={70}/></div></div></section>
  </>;
}

function About() {
  return <div className="page-wrap inner-page">
    <SectionHeading eyebrow="BEHIND THE DATA" title="A little about me." text="The person behind the projects, curiosity and code."/>
    <div className="about-layout"><div className="about-photo-panel glass"><ProfilePhoto large/><div className="photo-note"><Sparkles size={16}/> Curious by nature, analytical by practice.</div></div><div className="about-copy"><span className="eyebrow">HELLO THERE</span><h2>I'm Sinjini — interested in the stories hidden inside data.</h2><p>I'm a Computer Science and Technology graduate from the University of Engineering and Management, Kolkata. My hands-on experience includes a three-month Data Analysis Internship at Apeejay Surrendra Group, where I worked on sales analysis, forecasting and business intelligence.</p><p>I enjoy working across the data workflow: cleaning and exploring information, engineering useful features, evaluating machine-learning models and presenting findings through clear visualizations.</p><p>I'm interested in opportunities across Data Analytics, Business Intelligence, Data Engineering and AI/ML.</p><a className="button button-primary" href="/resume.pdf" download><Download size={16}/> Download resume</a></div></div>
    <div className="section sub-section"><SectionHeading eyebrow="WHAT I BRING" title="My toolkit"/><div className="skills-grid">{skills.map((group) => {const Icon=group.icon;return <div className="skill-card glass" key={group.title}><div className="skill-heading"><span><Icon size={19}/></span><h3>{group.title}</h3></div><div className="tag-row">{group.items.map(item=><span className="tag" key={item}>{item}</span>)}</div></div>})}</div></div>
    <div className="section sub-section"><SectionHeading eyebrow="EDUCATION" title="The foundation"/><div className="timeline-card glass"><div className="timeline-icon"><GraduationCap/></div><div><span className="eyebrow">EXPECTED 2026</span><h3>B.Tech in Computer Science and Technology</h3><p>University of Engineering and Management, Kolkata</p><span className="tag">CGPA: 8.30</span></div></div></div>
  </div>;
}

function Projects() {
  return <div className="page-wrap inner-page"><SectionHeading eyebrow="SELECTED WORK" title="Projects & explorations." text="A closer look at my work in data analysis, machine learning and business intelligence."/><div className="project-grid project-grid-page">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div>;
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);
  if (!project) return <div className="page-wrap inner-page"><h2>Project not found</h2><Link to="/projects" className="text-link">Back to projects <ArrowRight size={15}/></Link></div>;
  const Icon=project.icon;
  return <div className="page-wrap inner-page detail-page"><Link to="/projects" className="back-link"><ChevronRight size={15}/> All projects</Link><div className="detail-hero"><div><span className="eyebrow">PROJECT / {project.number} · {project.category}</span><h1>{project.title}</h1><p>{project.description}</p><div className="tag-row">{project.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div></div><ProjectVisual project={project}/></div><div className="detail-content"><article className="glass detail-block"><span className="eyebrow">OVERVIEW</span><h2>What it is</h2><p>{project.overview}</p></article><article className="glass detail-block"><span className="eyebrow">PROCESS</span><h2>What I worked on</h2><ul className="detail-list">{project.details.map(d=><li key={d}><CheckCircle2 size={17}/><span>{d}</span></li>)}</ul></article><article className="glass detail-block result-block"><span className="eyebrow">OUTCOME</span><h2>Key result</h2><p>{project.result}</p></article></div>{project.gallery?.length > 0 && <section className="project-gallery-section"><div className="internship-section-heading"><span className="eyebrow">PROJECT VISUALS</span><h2>Inside the work.</h2><p>Selected screenshots from the project notebook and dashboard.</p></div><div className="project-gallery-grid">{project.gallery.map((item) => <figure className="glass project-gallery-item" key={item.src}><img src={item.src} alt={item.title} loading="lazy"/><figcaption><h3>{item.title}</h3><p>{item.text}</p></figcaption></figure>)}</div></section>}<div className="detail-actions">{project.repo && <a className="button button-primary" href={project.repo} target="_blank" rel="noreferrer"><Github size={17}/> View GitHub repository <ExternalLink size={14}/></a>}<Link className="button button-ghost" to="/contact">Discuss this project <ArrowRight size={16}/></Link></div></div>;
}

function Experience() {
  return (
    <div className="page-wrap inner-page internship-page">
      <SectionHeading
        eyebrow="PROFESSIONAL EXPERIENCE"
        title="A closer look at my internship."
        text="A three-month data analysis internship focused on tea sales analysis, forecasting and business intelligence."
      />

      <section className="internship-hero glass">
        <div className="internship-hero-copy">
          <span className="eyebrow">JULY 20 — OCTOBER 19, 2026 · 3 MONTHS</span>
          <h2>Data Analysis Intern</h2>
          <h3>Apeejay Tea Limited</h3>
          <p>
            Worked on <strong>Tea Sales MIS &amp; Forecasting</strong>, an analytics project
            involving historical tea sales data, forecasting models and a Power BI dashboard.
            The work combined historical data analysis, forecasting-model evaluation and dashboard development.
          </p>
          <div className="tag-row">
            {['Python', 'Pandas', 'NumPy', 'Linear Regression', 'RMSE', 'Power BI'].map(x => <span className="tag" key={x}>{x}</span>)}
          </div>
        </div>
        <div className="internship-fact-panel">
          <div><span>ORGANIZATION</span><strong>Apeejay Tea Limited</strong></div>
          <div><span>PROJECT GUIDE</span><strong>Mr. Apurba Bhattacharya</strong></div>
          <div><span>MENTOR</span><strong>Mr. Joy Bagish</strong></div>
        </div>
      </section>

      <section className="internship-section">
        <div className="internship-section-heading"><span className="eyebrow">01 / PROJECT OVERVIEW</span><h2>Understanding tea sales data.</h2></div>
        <article className="glass internship-content-card">
          <p>
            The project focused on preparing and analysing tea sales data across multiple
            business dimensions, including distribution channel, geographic location, primary
            grade classification, grade subcategories, fiscal year and monthly periods.
            The analysis also included customer-account examination and price-trend assessment.
          </p>
          <p>
            The goal was to turn historical sales information into useful analysis and forecasts
            that could be explored through a business intelligence dashboard.
          </p>
        </article>
      </section>

      <section className="internship-section">
        <div className="internship-section-heading"><span className="eyebrow">02 / SCOPE OF WORK</span><h2>What I worked on.</h2></div>
        <div className="internship-work-grid">
          <article className="glass internship-work-card"><span className="work-number">01</span><h3>Data preparation &amp; analysis</h3><p>Prepared and analysed tea sales data segmented by distribution channel, geographic location, grade classification, fiscal year and monthly periods. Examined customer accounts and price trends.</p></article>
          <article className="glass internship-work-card"><span className="work-number">02</span><h3>Forecasting models</h3><p>Built and compared Linear Regression and Random Forest forecasting models, using RMSE to evaluate their performance.</p></article>
          <article className="glass internship-work-card"><span className="work-number">03</span><h3>Power BI dashboard</h3><p>Designed and delivered a Power BI dashboard covering key sales analysis, price trends, mark-name and garden analysis, auction-centre analysis and forecasting insights.</p></article>
        </div>
      </section>

      <section className="internship-section">
        <div className="internship-section-heading"><span className="eyebrow">03 / PROJECT GALLERY</span><h2>Behind the work.</h2></div>
        <div className="internship-gallery-grid">
          <figure className="glass internship-gallery-item"><img src="/internship-forecast.webp" alt="Future sales forecast dashboard" loading="lazy"/><figcaption><h3>Future sales forecast</h3><p>Compares the historical sales series with forecast values and presents summary forecast indicators.</p></figcaption></figure>
          <figure className="glass internship-gallery-item"><img src="/internship-sales-analysis.webp" alt="Tea sales analysis dashboard" loading="lazy"/><figcaption><h3>Sales analysis dashboard</h3><p>Brings together grade-wise sales, sale-type analysis, average-price buckets, monthly price trends and customer-level views.</p></figcaption></figure>
          <figure className="glass internship-gallery-item"><img src="/internship-production-analysis.webp" alt="Tea production analysis dashboard" loading="lazy"/><figcaption><h3>Production analysis</h3><p>Shows month-wise and garden-wise production, production by grade, and production-and-sales comparisons.</p></figcaption></figure>
          <figure className="glass internship-gallery-item"><img src="/internship-production-sales-mis.webp" alt="Major production and sales MIS dashboard" loading="lazy"/><figcaption><h3>Major MIS — production &amp; sales</h3><p>Summarises production and sales indicators, including garden performance and auction-centre analysis.</p></figcaption></figure>
        </div>
      </section>

      <section className="internship-section">
        <div className="internship-section-heading"><span className="eyebrow">04 / COMPLETION &amp; VERIFICATION</span><h2>Internship certificate.</h2></div>
        <div className="glass internship-certificate-card">
          <div className="certificate-icon"><FileText size={28}/></div>
          <div className="certificate-copy"><h3>Certificate of Internship Completion</h3><p>Apeejay Tea Limited · Issued 28 October 2026</p><span>Confirms completion of the three-month internship from 20 July to 19 October 2026.</span></div>
          <div className="certificate-actions"><a className="button button-primary" href="/internship-certificate.pdf" target="_blank" rel="noreferrer"><ExternalLink size={16}/> View certificate</a><a className="button button-ghost" href="/internship-certificate.pdf" download><Download size={16}/> Download PDF</a></div>
        </div>
      </section>

      
    </div>
  );
}

const certifications = [
  {
    title: "Databases and SQL for Data Science with Python",
    issuer: "IBM · Coursera",
    date: "July 5, 2026",
    file: "/certificates/databases-sql-data-science-python.pdf",
    verify: "https://coursera.org/verify/5RDWLZAD860M",
    available: true
  },
  {
    title: "Spring Boot Foundations",
    issuer: "Packt · Coursera",
    date: "May 7, 2026",
    file: "/certificates/spring-boot-foundations.pdf",
    verify: "https://coursera.org/verify/6XRSNNXQYHXQ",
    available: true
  },
  {
    title: "Testing and Advanced REST with Spring Boot",
    issuer: "Packt · Coursera",
    date: "May 7, 2026",
    file: "/certificates/testing-advanced-rest-spring-boot.pdf",
    verify: "https://coursera.org/verify/4DH22Y2FGGNV",
    available: true
  },
  {
    title: "Cyber Security Fundamentals",
    issuer: "University of London · Coursera",
    date: "October 12, 2025",
    file: "/certificates/cyber-security-fundamentals.pdf",
    verify: "https://coursera.org/verify/D57F3WT8HSOK",
    available: true
  }
];

function Certifications() {
  return <div className="page-wrap inner-page certifications-page">
    <SectionHeading eyebrow="LEARNING & CREDENTIALS" title="Certifications." text="Courses and credentials that reflect a continued interest in learning across data, databases, software development and security." />
    <div className="certifications-intro glass">
      <div className="certificate-icon"><GraduationCap size={27}/></div>
      <div><h3>Learning beyond the classroom</h3><p>Selected online courses completed through Coursera, with certificate documents and verification links where available.</p></div>
    </div>
    <div className="certification-grid">
      {certifications.map((cert) => <article className="glass certification-card" key={cert.title}>
        <div className="certification-card-top"><span className="certificate-icon"><FileText size={24}/></span><span className="certification-date">{cert.date}</span></div>
        <div className="certification-copy"><span className="eyebrow">COURSE CERTIFICATE</span><h3>{cert.title}</h3><p>{cert.issuer}</p></div>
        <div className="certification-actions">
          <a className="button button-primary" href={cert.file} target="_blank" rel="noreferrer"><ExternalLink size={15}/> View certificate</a>
          {cert.verify && <a className="button button-ghost" href={cert.verify} target="_blank" rel="noreferrer"><CheckCircle2 size={15}/> Verify</a>}
          {!cert.available && <span className="cert-file-note">Add the PDF to <code>public/certificates</code> using the filename listed in the setup note.</span>}
        </div>
      </article>)}
    </div>
  </div>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "sinjrajguruofficial26@gmail.com";
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(()=>setCopied(false),1800); } catch { window.location.href = `mailto:${email}`; } };
  return <div className="page-wrap inner-page contact-page"><div className="contact-card glass"><div className="contact-orb"/><span className="eyebrow">LET'S CONNECT</span><h1>Have something<br/>interesting in <em>mind?</em></h1><p>For opportunities, collaborations or a conversation about data and technology, feel free to reach out.</p><button className="button button-primary" onClick={copyEmail}><Mail size={17}/>{copied ? "Email copied!" : "Copy email address"}</button><div className="contact-links"><a href="mailto:sinjrajguruofficial26@gmail.com"><Mail/> Email <ArrowUpRight size={14}/></a><a href="https://linkedin.com/in/sinjini-rajguru-376081286" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight size={14}/></a><a href="https://github.com/Sinjini09-coder" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight size={14}/></a></div></div></div>;
}

function NotFound() { return <div className="page-wrap inner-page not-found"><span className="eyebrow">404 · WRONG TURN</span><h1>This page wandered<br/><em>off the chart.</em></h1><Link to="/" className="button button-primary">Back home <ArrowRight size={16}/></Link></div>; }

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "light");
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("portfolio-theme", theme); }, [theme]);
  useLayoutEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [location.pathname]);
  return <ThemeContext.Provider value={{theme, toggleTheme:()=>setTheme(t=>t==="light"?"dark":"light")}}>
    <div className="app-shell"><div className="ambient ambient-a"/><div className="ambient ambient-b"/><Header/><PageTransition><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="/experience" element={<Experience/>}/><Route path="/certifications" element={<Certifications/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></PageTransition><div className="page-wrap"><Footer/></div></div>
  </ThemeContext.Provider>;
}