"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Code2, ExternalLink, CodeXml, GraduationCap, Link2, Mail, MapPin, Menu, Terminal, X } from "lucide-react";
import { projects } from "./projects";

const nav = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Education", "#education"], ["Contact", "#contact"]];
const skills = [
  { title: "Backend development", items: ["Node.js", "Express.js", "Python", "Flask", "FastAPI", "RESTful APIs"] },
  { title: "Databases", items: ["PostgreSQL", "PostGIS", "MySQL", "SQL", "NoSQL concepts"] },
  { title: "Distributed systems", items: ["Microservices", "Replication", "Caching", "Cache consistency", "Load balancing", "Kafka"] },
  { title: "Languages & tools", items: ["JavaScript", "Python", "Java", "C", "C++", "Git", "GitHub", "Docker", "Linux"] },
  { title: "Security fundamentals", items: ["SQL Injection / XSS basics", "OSINT", "Digital forensics", "Nmap", "Burp Suite", "Wireshark", "Kali Linux"] },
];

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const Icon = project.icon;
  const reduceMotion = useReducedMotion();
  return (
    <motion.article className={project.featured ? "project-card project-card-featured project-tone-1" : "project-card project-tone-" + project.number}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay: index * 0.06, ease: "easeOut" }}>
      <div className="project-card-top"><span className="project-number">PROJECT / {project.number}</span><span className="project-icon" aria-hidden="true"><Icon size={19} /></span></div>
      <div className="project-copy">
        <p className="project-eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p className="project-kind">{project.kind}</p>
        <p className="project-description">{project.description}</p>
        <div className="project-highlights"><h4>What it does</h4><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <div className="project-architecture"><span>ARCHITECTURE & IMPLEMENTATION</span><p>{project.architecture}</p></div>
        {project.note && <p className="project-note">{project.note}</p>}
      </div>
      <div className="project-card-bottom">
        <div className="tag-list" aria-label={"Technologies used in " + project.title}>{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="project-arrow" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={"View " + project.title + " on GitHub"}><ArrowUpRight size={17} /></a>
      </div>
    </motion.article>
  );
}

export default function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="site-shell">
        <header className="navbar">
          <a className="brand" href="#home" aria-label="Ali Dawood home"><span className="brand-mark">A<span>D</span></span><span>ALI DAWOOD<small>BACKEND DEVELOPER</small></span></a>
          <button className="mobile-menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
          <nav id="primary-navigation" className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-cta" href="/Ali-Dawood-CV.pdf" target="_blank" rel="noopener noreferrer">View CV <ArrowUpRight size={14} /></a>
          </nav>
        </header>
        <main>
          <section className="hero" id="home" aria-labelledby="hero-title">
            <div className="hero-grid" aria-hidden="true" /><div className="hero-glow glow-one" aria-hidden="true" /><div className="hero-glow glow-two" aria-hidden="true" />
            <motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: "easeOut" }}>
              <div className="availability"><span /> OPEN TO JUNIOR BACKEND OPPORTUNITIES</div>
              <p className="hero-kicker">COMPUTER ENGINEERING · SOFTWARE DEVELOPMENT</p>
              <h1 id="hero-title">Building reliable<br /><span className="gradient-text">backend systems.</span></h1>
              <p className="hero-description">I&apos;m Ali, a Computer Engineering student focused on backend development, REST APIs, and distributed systems. I enjoy turning complex requirements into practical, maintainable software.</p>
              <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a><a className="button button-ghost" href="/Ali-Dawood-CV.pdf" download>Download CV <ArrowDown size={15} /></a></div>
              <div className="hero-meta"><span><MapPin size={13} /> Nablus, Palestine</span><i aria-hidden="true" /><span><Code2 size={13} /> Node.js · Python · APIs</span></div>
            </motion.div>
            <div className="hero-orbit" aria-hidden="true">
              <div className="orbit orbit-a"><span className="orbit-satellite satellite-a" /></div><div className="orbit orbit-b"><span className="orbit-satellite satellite-b" /></div><div className="orbit orbit-c"><span className="orbit-satellite satellite-c" /></div>
              <div className="orbit-core"><span>A<span className="core-dot">.</span>D</span><small>BUILD / LEARN<br />REPEAT</small></div>
              <span className="orbit-label label-a">SYSTEMS / 01</span><span className="orbit-label label-b">ENGINEERING</span>
            </div>
            <a href="#about" className="scroll-cue"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
          </section>
          <div className="intro-strip"><div><span className="strip-index">01 / FOCUS</span><p><strong>Backend engineering</strong> with an interest in dependable services and clean APIs.</p></div><span className="strip-spark" aria-hidden="true">✳</span></div>

          <section className="section" id="about" aria-labelledby="about-title">
            <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> 01 — ABOUT ME</div><h2 id="about-title">Thoughtful engineering.<br /><span className="gradient-text">Practical solutions.</span></h2><p>A little about how I approach software development.</p></div>
            <div className="about-grid">
              <div className="about-copy"><p className="lead-copy">I&apos;m a Computer Engineering student at An-Najah National University with a strong focus on backend development.</p><p>Through academic and collaborative projects, I&apos;ve worked with RESTful APIs, service-based applications, relational databases, and distributed-system concepts. I value clear architecture, reliable behavior, and code that is understandable and maintainable.</p><p>I&apos;m currently looking for an opportunity to grow as a Junior Backend Developer, contribute to a development team, and keep learning through real-world engineering challenges.</p><a className="text-link" href="https://github.com/AliDawood55" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={14} /></a></div>
              <div className="principles">{[["01", "API-first thinking", "Designing clear interfaces and predictable service behavior."], ["02", "Reliable foundations", "Paying attention to data, validation, and maintainable structure."], ["03", "Continuous learning", "Improving through collaboration, experimentation, and feedback."]].map(([number, title, description]) => <div className="principle" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={15} aria-hidden="true" /></div>)}</div>
            </div>
          </section>

          <section className="section projects-section" id="projects" aria-labelledby="projects-title">
            <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> 02 — SELECTED WORK</div><h2 id="projects-title">Projects built to<br /><span className="gradient-text">solve real problems.</span></h2><p>Four projects, with the problem, implementation, and technologies behind each one.</p></div>
            <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
            <div className="projects-foot"><span>MORE CODE · MORE LEARNING</span><a href="https://github.com/AliDawood55" target="_blank" rel="noopener noreferrer">View GitHub profile <ExternalLink size={13} /></a></div>
          </section>
          <section className="section skills-section" id="skills" aria-labelledby="skills-title">
            <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> 03 — TOOLKIT</div><h2 id="skills-title">Tools for building<br /><span className="gradient-text">the backend layer.</span></h2><p>Technologies and concepts used across coursework and projects.</p></div>
            <div className="skills-layout"><div className="skills-intro"><div className="skills-symbol"><Terminal size={24} /></div><h3>Curiosity meets<br /><span>implementation.</span></h3><p>My toolkit continues to grow as I build, test, and explore new approaches to software engineering.</p></div><div className="skills-groups">{skills.map((group, index) => <div className="skill-group" key={group.title}><h3><span>0{index + 1}</span>{group.title}</h3><div>{group.items.map((item) => <span className="skill-chip" key={item}>{item}</span>)}</div></div>)}</div></div>
          </section>
          <section className="section education-section" id="education" aria-labelledby="education-title">
            <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> 04 — EDUCATION</div><h2 id="education-title">Learning the foundations<br /><span className="gradient-text">of engineering.</span></h2></div>
            <div className="education-card"><div className="education-icon"><GraduationCap size={25} /></div><div><h3>An-Najah National University</h3><p>Nablus, Palestine</p><p className="education-degree">B.Sc. in Computer Engineering</p><p>Expected graduation: January 2027</p><p className="education-note">All academic coursework completed; practical training is the remaining degree requirement.</p></div></div>
            <div className="language-line"><span>LANGUAGES</span><p>Arabic — Native <i aria-hidden="true" /> English — Intermediate</p></div>
          </section>
          <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="contact-glow" aria-hidden="true" /><div className="contact-inner">
            <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> 05 — GET IN TOUCH</div><h2 id="contact-title">Let&apos;s build something<br /><span className="gradient-text">meaningful.</span></h2><p>I&apos;m open to junior backend opportunities, internships, and collaborative projects. Feel free to reach out.</p></div>
            <a className="contact-button" href="mailto:alidawooda232@gmail.com">Start a conversation <ArrowUpRight size={16} /></a>
            <div className="contact-socials"><a href="mailto:alidawooda232@gmail.com"><Mail size={15} /> Email</a><a href="https://github.com/AliDawood55" target="_blank" rel="noopener noreferrer"><CodeXml size={15} /> GitHub</a><a href="https://www.linkedin.com/in/ali-dawood-ce/" target="_blank" rel="noopener noreferrer"><Link2 size={15} /> LinkedIn</a></div>
            <p className="contact-location"><MapPin size={13} /> Based in Nablus, Palestine</p>
          </div></section>
        </main>
        <footer className="footer"><a className="footer-brand" href="#home">A<span>.</span>D</a><p>© 2026 Ali Dawood. Built with care.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
      </div>
    </>
  );
}
