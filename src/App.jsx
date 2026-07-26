import { useEffect, useRef } from "react";
import {
  CAPABILITIES,
  EXPERIENCE,
  MANUFACTURING_PRACTICE,
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  STATS,
} from "./data";
import { installPortfolioMotion } from "./motion";
import BlueprintCanvas from "./BlueprintCanvas";

function SheetHead({ display, id, no, title, dim }) {
  return (
    <div className="sheet-head" data-motion="section-title">
      <span className="sheet-no">{no}</span>
      <h2 className="sheet-title" id={id}>{title}</h2>
      <span className="sheet-display" aria-hidden="true">{display}</span>
      <div className="dim-line"><i>{dim}</i></div>
    </div>
  );
}

function Opening({ motionEnabled }) {
  return (
    <header className="hero" id="top">
      {motionEnabled && <BlueprintCanvas />}
      <div className="hero-content wrap" data-motion="parallax">
        <p className="hero-kicker">{PROFILE.primaryRole}</p>
        <h1>{PROFILE.name}</h1>
        <p className="hero-en">{PROFILE.nameEn}</p>
        <p className="hero-role">{PROFILE.summary}</p>
        <p className="hero-role">{PROFILE.direction}</p>
      </div>
      <div className="hero-role-side">
        <span>{"// "}{PROFILE.primaryRole}</span>
        <span>{"// "}{PROFILE.secondaryRole}</span>
      </div>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#contact">联系我</a>
        <a className="btn btn-ghost" href="#projects">查看项目 →</a>
      </div>
      <div className="hero-foot">
        <span className="scroll-hint">SCROLL</span>
        <span>FIG.01 · COVER SHEET · SCALE 1:1</span>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className="sheet wrap" id="about" aria-labelledby="about-title">
      <SheetHead
        id="about-title"
        no="SHEET 01 / PROFILE"
        title="个人概览"
        display="PROFILE"
        dim="420.0"
      />
      <div className="about-grid" data-motion="stagger">
        <div className="about-text">
          <h3>制造现场与数字化交付</h3>
          <p>{PROFILE.company}</p>
          <p>{PROFILE.edu}</p>
          <div className="contact-rows">
            <div><span>TEL</span>{PROFILE.phone}</div>
            <div><span>MAIL</span>{PROFILE.email}</div>
            <div><span>LOC</span>{PROFILE.location}</div>
          </div>
          <div className="stat-strip">
            {STATS.map((stat) => (
              <div className="stat" key={stat.label}>
                <b>{stat.num}<sup>{stat.sup}</sup></b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="sheet experience-sheet" id="experience" aria-labelledby="experience-title">
      <SheetHead
        id="experience-title"
        no="SHEET 02 / EXPERIENCE"
        title="工作经历"
        display="EXPERIENCE"
        dim="560.0"
      />
      <div className="experience-grid" data-motion="stagger">
        {EXPERIENCE.map((experience) => (
          <article className="experience-card" key={experience.id}>
            <p className="sheet-no">{experience.eyebrow}</p>
            <h3>{experience.title}</h3>
            <ul>
              {experience.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function ManufacturingPractice() {
  return (
    <section className="sheet practice-sheet" id="practice" aria-labelledby="practice-title">
      <SheetHead
        id="practice-title"
        no="SHEET 03 / PRACTICE"
        title="制造现场实践"
        display="MANUFACTURING PRACTICE"
        dim="680.0"
      />
      <article className="practice-case" data-motion="stagger" aria-labelledby="practice-case-title">
        <p className="sheet-no">{MANUFACTURING_PRACTICE.code}</p>
        <h3 id="practice-case-title">{MANUFACTURING_PRACTICE.title}</h3>
        <p>{MANUFACTURING_PRACTICE.scope}</p>
        <div className="practice-flow" aria-label="问题—分析变量—改善协同">
          {MANUFACTURING_PRACTICE.stages.map((stage) => (
            <section className="practice-stage" key={stage.id}>
              <p className="practice-stage-code">{stage.label}</p>
              <h4>{stage.title}</h4>
              <ul>
                {stage.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </section>
  );
}

function Projects() {
  return (
    <section className="sheet projects-sheet" id="projects" aria-labelledby="projects-title" aria-label="精选项目">
      <SheetHead
        id="projects-title"
        no="SHEET 04 / PROJECTS"
        title="精选项目"
        display="SELECTED WORK"
        dim="840.0"
      />
      <div className="proj-grid" data-motion="stagger">
        {PROJECTS.map((project) => (
          <article className="proj-card" data-motion="project-card" key={project.code}>
            <div className="proj-head">
              <span className="dwg-no">{project.dwg}</span>
              <span className="stamp">{project.status}</span>
            </div>
            <div className="proj-media" data-motion="project-media">
              {project.media.map((media) => (
                <figure
                  className={`proj-media-${media.kind}`}
                  key={media.alt}
                  style={{ aspectRatio: `${media.width} / ${media.height}` }}
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    <span>{media.label}</span>
                    <span>{media.width} × {media.height}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="proj-body">
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <div className="tag-row">
                {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              <div className="proj-foot">
                <span>{project.en}</span>
                <span>{project.scene}</span>
                <span>{project.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="sheet wrap" id="skills" aria-labelledby="skills-title">
      <SheetHead
        id="skills-title"
        no="SHEET 05 / CAPABILITY"
        title="能力与技能"
        display="CAPABILITIES"
        dim="320.0"
      />
      <div className="cap-grid" data-motion="stagger">
        {CAPABILITIES.map((capability) => (
          <article className="cap-card" key={capability.no}>
            <span className="cap-no">{capability.no}</span>
            <h3>{capability.title}</h3>
            <ul>{capability.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="skill-groups" data-motion="stagger">
        {SKILL_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`skill-${group.id}`}>
            <h3 id={`skill-${group.id}`}>{group.title}</h3>
            <p>{group.skills.join(" · ")}</p>
          </section>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-sheet" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner wrap" data-motion="parallax">
        <div className="contact-title-block" data-motion="section-title">
          <span className="sheet-no">SHEET 06 / CONTACT</span>
          <h2 className="contact-big" id="contact-title">让车间的问题，<br />变成<em>跑起来的系统</em>。</h2>
        </div>
        <div className="contact-content" data-motion="stagger">
          <div className="contact-lines">
            <a href={`tel:${PROFILE.phone}`}><span>TEL</span>{PROFILE.phone}</a>
            <a href={`mailto:${PROFILE.email}`}><span>MAIL</span>{PROFILE.email}</a>
            <div><span>LOC</span>{PROFILE.location}</div>
          </div>
          <div className="title-block-bar">
            <div>DRAWN BY<b>{PROFILE.name} / {PROFILE.nameEn}</b></div>
            <div>DATE<b>2026-07</b></div>
            <div>SCALE<b>1 : 1</b></div>
            <div>SHEET<b>06 / 06</b></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Page({ motionEnabled, rootRef }) {
  return (
    <div ref={rootRef}>
      {motionEnabled && (
        <div className="opening-curtain" aria-hidden="true">
          <span className="opening-measure" />
        </div>
      )}
      <aside className="frame-ruler" aria-hidden="true">
        <span>ZS-PORTFOLIO-2026</span>
        {[8, 7, 6, 5, 4, 3, 2, 1].map((number) => <span className="tick" key={number}>— {number}</span>)}
        <span>REV.A</span>
      </aside>
      <nav className="nav" aria-label="页面导航">
        <div className="nav-inner">
          <a className="nav-logo" href="#top">ZS<b>·蓝图</b></a>
          <div className="nav-links">
            {NAV_LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a className="nav-cta" href="#contact">联系</a>
          </div>
        </div>
      </nav>
      <main>
        <Opening motionEnabled={motionEnabled} />
        <About />
        <Experience />
        <ManufacturingPractice />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default function App({ motionEnabled = true }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!motionEnabled || !rootRef.current) return undefined;
    return installPortfolioMotion(rootRef.current);
  }, [motionEnabled]);

  return <Page motionEnabled={motionEnabled} rootRef={rootRef} />;
}
