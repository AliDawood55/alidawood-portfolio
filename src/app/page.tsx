"use client";

import { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Braces, Code2,
  Database, ExternalLink, CodeXml, GraduationCap, Link2, Mail, MapPin,
  Menu, ShieldCheck, Terminal, X,
} from "lucide-react";

const projects = [
  {
    number: "01", title: "MedOrbit", category: "SMART HEALTHCARE PLATFORM",
    description: "A collaborative healthcare platform bringing together appointment workflows, medical records, and AI-assisted services through a service-oriented architecture.",
    tags: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Kafka"],
    href: "https://github.com/AliDawood55/MedOrbit", tone: "mint", icon: <Database size={19} />,
  },
  {
    number: "02", title: "HealthPal Platform API", category: "HEALTHCARE REST API",
    description: "A multi-role healthcare backend connecting patients and care providers through authentication, appointment scheduling, consultations, and supporting API services.",
    tags: ["Node.js", "Express.js", "REST API"],
    href: "https://github.com/AliDawood55/healthpal-platform-api", tone: "blue", icon: <Braces size={19} />,
  },
  {
    number: "03", title: "Bazar System", category: "DISTRIBUTED ONLINE BOOKSTORE",
    description: "A distributed bookstore built around microservices, replicated services, caching, cache consistency, and round-robin load balancing.",
    tags: ["Python", "Flask", "Docker", "Microservices"],
    href: "https://github.com/AliDawood55/bazar-system", tone: "violet", icon: <Code2 size={19} />,
  },
  {
    number: "04", title: "USB Sentinel", category: "OFFLINE-FIRST SECURITY TOOL",
    description: "A USB malware scanning utility designed with an offline-first workflow and a read-only-by-default approach.",
    tags: ["C17", "Windows", "Linux"],
    href: "https://github.com/AliDawood55/USB-Sentinel", tone: "rose", icon: <ShieldCheck size={19} />,
  },
];

const skillGroups = [
  { title: "Backend Development", items: ["Node.js", "Express.js", "Python", "Flask", "FastAPI", "RESTful APIs"] },
  { title: "Databases", items: ["PostgreSQL", "PostGIS", "MySQL", "SQL", "NoSQL Concepts"] },
  { title: "Distributed Systems", items: ["Microservices", "Replication", "Caching", "Cache Consistency", "Load Balancing"] },
  { title: "Languages & Tools", items: ["JavaScript", "Python", "Java", "C / C++", "Git", "GitHub", "Docker", "Linux"] },
  { title: "Security Fundamentals", items: ["OWASP Basics", "SQL Injection / XSS", "OSINT", "Digital Forensics", "Nmap", "Burp Suite", "Wireshark", "Kali Linux"] },
];

const navItems = [
  ["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"],
  ["Education", "#education"], ["Contact", "#contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="site-shell">
        <header className="navbar">
          <a className="brand" href="#home" aria-label="Ali Dawood home">
            <span className="brand-mark">A<span>D</span></span>
            <span>ALI DAWOOD<small>BACKEND DEVELOPER</small></span>
          </a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-cta" href="/Ali-Dawood-CV.pdf" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={14} /></a>
          </nav>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="hero-grid" /><div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
            <motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
              <div className="availability"><span /> OPEN TO JUNIOR BACKEND OPPORTUNITIES</div>
              <p className="hero-kicker">COMPUTER ENGINEERING Â· SOFTWARE DEVELOPMENT</p>
              <h1>Building reliable<br /><span className="gradient-text">backend systems.</span></h1>
              <p className="hero-description">I&apos;m Ali, a Computer Engineering student focused on backend development, REST APIs, and distributed systems. I enjoy turning complex requirements into practical, maintainable software.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a>
                <a className="button button-ghost" href="/Ali-Dawood-CV.pdf" download>Download CV <ArrowDown size={15} /></a>
              </div>
              <div className="hero-meta">
                <span><MapPin size={13} /> Nablus, Palestine</span><i />
                <span><Code2 size={13} /> Node.js Â· Python Â· APIs</span>
              </div>
            </motion.div>
            <div className="hero-orbit" aria-hidden="true">
              <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
              <div className="orbit-node node-a" /><div className="orbit-node node-b" /><div className="orbit-node node-c" />
              <div className="orbit-core"><span>A<span className="core-dot">.</span>D</span><small>BUILD / LEARN<br />REPEAT</small></div>
              <span className="orbit-label label-a">SYSTEMS / 01</span><span className="orbit-label label-b">ENGINEERING</span>
            </div>
            <a href="#about" className="scroll-cue"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
          </section>

          <div className="intro-strip">
            <div><span className="strip-index">01 / FOCUS</span><p><strong>Backend engineering</strong> with an interest in dependable services and clean APIs.</p></div>
            <span className="strip-spark">âœ³</span>
          </div>

          <section className="section" id="about">
            <div className="section-heading">
              <div className="eyebrow"><span className="eyebrow-dot" /> 01 â€” ABOUT ME</div>
              <h2>Thoughtful engineering.<br /><span className="gradient-text">Practical solutions.</span></h2>
              <p>A little about how I approach software development.</p>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <p className="lead-copy">I&apos;m a Computer Engineering student at An-Najah National University with a strong focus on backend development.</p>
                <p>Through academic and collaborative projects, I&apos;ve worked with RESTful APIs, service-based applications, relational databases, and distributed-system concepts. I value clear architecture, reliable behavior, and code that is understandable and maintainable.</p>
                <p>I&apos;m currently looking for an opportunity to grow as a Junior Backend Developer, contribute to a development team, and keep learning through real-world engineering challenges.</p>
                <a className="text-link" href="https://github.com/AliDawood55" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={14} /></a>
              </div>
              <div className="principles">
                {[
                  ["01", "API-first thinking", "Designing clear interfaces and predictable service behavior."],
                  ["02", "Reliable foundations", "Paying attention to data, validation, and maintainable structure."],
                  ["03", "Continuous learning", "Improving through collaboration, experimentation, and feedback."],
                ].map(([n, title, desc]) => <div className="principle" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={15} /></div>)}
              </div>
            </div>
          </section>

          <section className="section projects-section" id="projects">
            <div className="section-heading">
              <div className="eyebrow"><span className="eyebrow-dot" /> 02 â€” SELECTED WORK</div>
              <h2>Projects built to<br /><span className="gradient-text">solve real problems.</span></h2>
              <p>A selection of collaborative and personal software projects.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.article className={`project-card ${project.tone}`} key={project.number} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .06 }}>
                  <div className="project-top"><span>PROJECT / {project.number}</span><span className="project-icon">{project.icon}</span></div>
                  <div className="project-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p></div>
                  <div className="project-bottom"><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-arrow" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowUpRight size={16} /></a></div>
                </motion.article>
              ))}
            </div>
            <div className="projects-foot"><span>MORE CODE Â· MORE LEARNING</span><a href="https://github.com/AliDawood55" target="_blank" rel="noreferrer">View GitHub profile <ExternalLink size={13} /></a></div>
          </section>

          <section className="section skills-section" id="skills">
            <div className="section-heading">
              <div className="eyebrow"><span className="eyebrow-dot" /> 03 â€” TOOLKIT</div>
              <h2>Tools for building<br /><span className="gradient-text">the backend layer.</span></h2>
              <p>Technologies and concepts I&apos;ve used across coursework and projects.</p>
            </div>
            <div className="skills-layout">
              <div className="skills-intro"><div className="skills-symbol"><Terminal size={24} /></div><h3>Curiosity meets<br /><span>implementation.</span></h3><p>My toolkit continues to grow as I build, test, and explore new approaches to software engineering.</p></div>
              <div className="skills-groups">
                {skillGroups.map((group, index) => <div className="skill-group" key={group.title}><h3><span>0{index + 1}</span>{group.title}</h3><div>{group.items.map(item => <span className="skill-chip" key={item}>{item}</span>)}</div></div>)}
              </div>
            </div>
          </section>

          <section className="section education-section" id="education">
            <div className="section-heading">
              <div className="eyebrow"><span className="eyebrow-dot" /> 04 â€” EDUCATION</div>
              <h2>Learning the foundations<br /><span className="gradient-text">of engineering.</span></h2>
            </div>
            <div className="education-card">
              <div className="education-icon"><GraduationCap size={25} /></div>
              <div><h3>An-Najah National University</h3><p>Nablus, Palestine</p><p className="education-degree">B.Sc. in Computer Engineering</p><p>Expected graduation: January 2027</p><p className="education-note">All academic coursework completed; practical training is the remaining degree requirement.</p></div>
            </div>
            <div className="language-line"><span>LANGUAGES</span><p>Arabic â€” Native <i /> English â€” Intermediate</p></div>
          </section>

          <section className="contact-section" id="contact">
            <div className="contact-glow" />
            <div className="contact-inner">
              <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> 05 â€” GET IN TOUCH</div><h2>Let&apos;s build something<br /><span className="gradient-text">meaningful.</span></h2><p>I&apos;m open to junior backend opportunities, internships, and collaborative projects. Feel free to reach out.</p></div>
              <a className="contact-button" href="mailto:alidawooda232@gmail.com">Start a conversation <ArrowUpRight size={16} /></a>
              <div className="contact-socials">
                <a href="mailto:alidawooda232@gmail.com"><Mail size={15} /> Email</a>
                <a href="https://github.com/AliDawood55" target="_blank" rel="noreferrer"><CodeXml size={15} /> GitHub</a>
                <a href="https://www.linkedin.com/in/ali-dawood-ce/" target="_blank" rel="noreferrer"><Link2 size={15} /> LinkedIn</a>
              </div>
              <p className="contact-location"><MapPin size={13} /> Based in Nablus, Palestine</p>
            </div>
          </section>
        </main>
        <footer className="footer"><a className="footer-brand" href="#home">A<span>.</span>D</a><p>Â© 2026 Ali Dawood. Built with care.</p><a className="back-top" href="#home">BACK TO TOP â†‘</a></footer>
      </div>
    </>
  );
}
