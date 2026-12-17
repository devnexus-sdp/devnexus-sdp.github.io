import { bootstrapApplication } from '@angular/platform-browser';
import { AfterViewInit, Component, HostListener, NgZone, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Role {
  title: string;
  dates: string;
  points: string[];
  tags: string[];
}

interface Company {
  name: string;
  meta: string;
  roles: Role[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a class="skip" href="#about">Skip to content</a>

    <header class="nav" [class.nav-scrolled]="scrolled" [class.nav-open]="menuOpen">
      <a class="brand" href="#top" aria-label="Back to top" (click)="menuOpen = false">
        <span class="brand-prompt">~/</span><span class="brand-name">shivam</span><span class="cursor" aria-hidden="true"></span>
      </a>
      <nav id="main-nav" aria-label="Main navigation">
        <a *ngFor="let n of nav; let i = index" [href]="'#' + n.id" (click)="menuOpen = false">
          <span class="nav-idx">0{{ i + 1 }}.</span>{{ n.label }}
        </a>
        <div class="nav-mobile-extra">
          <a class="btn btn-primary" href="Shivam_Paliwal.pdf" download="Shivam_Paliwal_Resume.pdf">Download résumé</a>
        </div>
      </nav>
      <div class="nav-right">
        <a class="icon-link" [href]="githubUrl" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.github"/></svg>
        </a>
        <a *ngIf="linkedinUrl" class="icon-link" [href]="linkedinUrl" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.linkedin"/></svg>
        </a>
        <a class="btn btn-outline btn-sm hide-sm" href="Shivam_Paliwal.pdf" download="Shivam_Paliwal_Resume.pdf">resume.pdf</a>
        <button class="burger" type="button" [attr.aria-expanded]="menuOpen" aria-controls="main-nav"
                [attr.aria-label]="menuOpen ? 'Close menu' : 'Open menu'" (click)="menuOpen = !menuOpen">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>

    <main id="top">
      <!-- Hero -->
      <section class="hero">
        <div class="grid-bg" aria-hidden="true"></div>
        <div class="orb orb-a" aria-hidden="true"></div>
        <div class="orb orb-b" aria-hidden="true"></div>
        <div class="wrap hero-grid">
          <div class="hero-copy reveal">
            <p class="status-pill"><span class="pulse"></span>Available for new opportunities</p>
            <p class="prompt-line"><span class="p-user">shivam&#64;gurgaon</span><span class="p-sep">:</span><span class="p-path">~</span>$ whoami</p>
            <h1>Shivam <span class="grad">Paliwal</span></h1>
            <p class="typed" aria-live="polite"><span class="typed-gt">&gt;</span> {{ typedText }}<span class="caret" aria-hidden="true"></span></p>
            <p class="lede">I design and ship enterprise software end-to-end: <strong>Java &amp; Spring Boot</strong> services,
              tuned <strong>MySQL &amp; Oracle</strong> databases and the <strong>Angular</strong> interfaces people use every day.</p>
            <div class="actions">
              <a class="btn btn-primary" href="#projects">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.code"/></svg>View my work</a>
              <a class="btn btn-outline" href="Shivam_Paliwal.pdf" download="Shivam_Paliwal_Resume.pdf">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.download"/></svg>Download résumé</a>
            </div>
            <div class="socials">
              <a [href]="githubUrl" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.github"/></svg>github.com/devnexus-sdp</a>
              <a *ngIf="linkedinUrl" [href]="linkedinUrl" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.linkedin"/></svg>LinkedIn</a>
              <a [href]="'mailto:' + email">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.mail"/></svg>Email</a>
            </div>
          </div>

          <div class="editor reveal" aria-label="Profile summary as a Java class">
            <div class="win-bar">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="win-tab active">ShivamPaliwal.java</span>
              <span class="win-tab">application.yml</span>
            </div>
            <pre class="code"><code><span class="ln">1</span><span class="an">&#64;Service</span>
<span class="ln">2</span><span class="kw">public class</span> <span class="ty">ShivamPaliwal</span>
<span class="ln">3</span>    <span class="kw">implements</span> <span class="ty">SolutionsEngineer</span> &#123;
<span class="ln">4</span>
<span class="ln">5</span>  <span class="ty">String</span> role  = <span class="st">"Solutions Engineer"</span>;
<span class="ln">6</span>  <span class="ty">String</span> based = <span class="st">"Gurgaon, India"</span>;
<span class="ln">7</span>  <span class="ty">int</span>    years = <span class="nu">3</span>; <span class="cm">// and counting</span>
<span class="ln">8</span>  <span class="ty">List</span>&lt;<span class="ty">String</span>&gt; stack = <span class="ty">List</span>.<span class="fn">of</span>(
<span class="ln">9</span>      <span class="st">"Java"</span>, <span class="st">"Spring Boot"</span>, <span class="st">"Angular"</span>,
<span class="ln">10</span>      <span class="st">"MySQL"</span>, <span class="st">"Oracle"</span>);
<span class="ln">11</span>
<span class="ln">12</span>  <span class="an">&#64;Override</span>
<span class="ln">13</span>  <span class="kw">public</span> <span class="ty">Solution</span> <span class="fn">build</span>(<span class="ty">Problem</span> p) &#123;
<span class="ln">14</span>    <span class="kw">return</span> <span class="fn">design</span>(p)
<span class="ln">15</span>        .<span class="fn">withCleanApis</span>()
<span class="ln">16</span>        .<span class="fn">optimizeQueries</span>()
<span class="ln">17</span>        .<span class="fn">ship</span>(); <span class="cm">// zero rollbacks</span>
<span class="ln">18</span>  &#125;
<span class="ln">19</span>&#125;</code></pre>
            <div class="win-status">
              <span><i class="ok"></i>BUILD SUCCESS</span>
              <span>Java 17 · UTF-8</span>
            </div>
          </div>
        </div>
        <a class="scroll-cue" href="#about" aria-label="Scroll to about"><span>scroll</span><i></i></a>
      </section>

      <!-- Stats -->
      <section class="stats" aria-label="Highlights">
        <div class="wrap stats-grid">
          <div class="stat reveal" *ngFor="let m of metrics" [title]="m.text">
            <strong>{{ m.value }}</strong>
            <span>{{ m.title }}</span>
          </div>
        </div>
      </section>

      <!-- About -->
      <section id="about" class="section">
        <div class="wrap">
          <header class="section-head reveal">
            <span class="sh-idx">01.</span><h2>about<span class="grad">()</span></h2><span class="sh-line"></span>
          </header>
          <div class="about-grid">
            <div class="terminal reveal">
              <div class="win-bar">
                <span class="dots"><i></i><i></i><i></i></span>
                <span class="win-title">bash — about.md</span>
              </div>
              <div class="term-body">
                <p class="cmd"><span class="p-path">~</span>$ cat about.md</p>
                <p>I have spent more than three years building scalable, full-stack web applications for enterprise clients.
                  My work centres on <span class="hl">Java and Spring Boot REST APIs</span>, <span class="hl">MySQL and Oracle</span>
                  database design, and <span class="hl">Angular</span> front-ends, delivered end-to-end with Agile teams.</p>
                <p>Before engineering, I spent three years at ICICI Bank as a Branch Sales Manager. It taught me to keep the
                  client's business in view, which is a big part of how I approach solutions work today.</p>
                <p class="cmd"><span class="p-path">~</span>$ <span class="caret" aria-hidden="true"></span></p>
              </div>
            </div>
            <div class="about-side reveal">
              <div class="kv"><span>role</span><strong>Solutions Engineer</strong></div>
              <div class="kv"><span>company</span><strong>Ascent Risk &amp; Resilience</strong></div>
              <div class="kv"><span>focus</span><strong>Java · Spring Boot · Angular</strong></div>
              <div class="kv"><span>open_source</span><strong>3 reusable libraries</strong></div>
              <div class="kv"><span>based_in</span><strong>Gurgaon, India</strong></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Experience -->
      <section id="experience" class="section section-alt">
        <div class="wrap">
          <header class="section-head reveal">
            <span class="sh-idx">02.</span><h2>git log <span class="grad">--career</span></h2><span class="sh-line"></span>
          </header>
          <div class="gitlog">
            <div class="company reveal" *ngFor="let c of companies; let ci = index">
              <div class="company-head">
                <span class="branch">{{ ci === 0 ? 'main' : 'previous' }}</span>
                <h3>{{ c.name }}</h3>
                <span class="meta">{{ c.meta }}</span>
              </div>
              <details class="commit" *ngFor="let r of c.roles; let first = first" [open]="first && ci === 0">
                <summary>
                  <span class="node" aria-hidden="true"></span>
                  <span class="hash">{{ hash(r.title) }}</span>
                  <span class="head-tag" *ngIf="first && ci === 0">HEAD</span>
                  <span class="role-title">{{ r.title }}</span>
                  <span class="role-dates">{{ r.dates }}</span>
                  <span class="chev" aria-hidden="true"></span>
                </summary>
                <div class="commit-body">
                  <ul><li *ngFor="let p of r.points">{{ p }}</li></ul>
                  <div class="tags"><span *ngFor="let t of r.tags">{{ t }}</span></div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      <!-- Projects -->
      <section id="projects" class="section">
        <div class="wrap">
          <header class="section-head reveal">
            <span class="sh-idx">03.</span><h2>repositories<span class="grad">/</span></h2><span class="sh-line"></span>
          </header>
          <p class="section-sub reveal">Open-source libraries and tools that remove repetitive work.</p>
          <div class="repos">
            <article class="repo reveal" *ngFor="let p of projects">
              <div class="repo-top">
                <svg class="repo-icon" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.repo"/></svg>
                <h3>{{ p.name }}</h3>
              </div>
              <p class="repo-kind">{{ p.kind }}</p>
              <p class="repo-desc">{{ p.description }}</p>
              <div class="repo-stat" *ngIf="p.stat"><strong>{{ p.stat.value }}</strong><span>{{ p.stat.label }}</span></div>
              <ul class="diff"><li *ngFor="let h of p.highlights"><span aria-hidden="true">+</span>{{ h }}</li></ul>
              <div class="repo-langs">
                <span *ngFor="let t of p.tags; let ti = index"><i [style.background]="langColor(ti)"></i>{{ t }}</span>
              </div>
              <div class="repo-links">
                <a *ngFor="let l of p.links" [href]="l.url" target="_blank" rel="noopener noreferrer">
                  <svg *ngIf="l.label === 'GitHub'" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.github"/></svg>
                  <svg *ngIf="l.label !== 'GitHub'" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.box"/></svg>
                  {{ l.label }}</a>
                <a [href]="p.doc" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.doc"/></svg>Docs</a>
              </div>
            </article>
          </div>
          <a class="more-link reveal" [href]="githubUrl" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.github"/></svg>
            See everything on GitHub <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <!-- Skills -->
      <section id="skills" class="section section-alt">
        <div class="wrap">
          <header class="section-head reveal">
            <span class="sh-idx">04.</span><h2>tech<span class="grad">.stack</span></h2><span class="sh-line"></span>
          </header>
          <div class="skill-tabs reveal" role="tablist" aria-label="Skill categories">
            <button type="button" role="tab" *ngFor="let s of skills; let i = index"
                    [attr.aria-selected]="activeSkill === i" [class.active]="activeSkill === i"
                    (click)="activeSkill = i">{{ s.file }}</button>
          </div>
          <div class="skills">
            <div class="skill reveal" *ngFor="let s of skills; let i = index" [class.dim]="activeSkill !== -1 && activeSkill !== i">
              <div class="skill-head">
                <span class="skill-icon">{{ s.icon }}</span>
                <div><h3>{{ s.name }}</h3><p>{{ s.file }}</p></div>
                <span class="skill-count">{{ s.items.length }}</span>
              </div>
              <div class="chips"><span *ngFor="let it of s.items">{{ it }}</span></div>
            </div>
          </div>
          <p class="skills-reset reveal" *ngIf="activeSkill !== -1"><button type="button" (click)="activeSkill = -1">show all</button></p>
        </div>
      </section>

      <!-- Education -->
      <section id="education" class="section">
        <div class="wrap">
          <header class="section-head reveal">
            <span class="sh-idx">05.</span><h2>education<span class="grad">.json</span></h2><span class="sh-line"></span>
          </header>
          <div class="edu-list">
            <div class="edu reveal" *ngFor="let e of education">
              <span class="edu-years">{{ e.years }}</span>
              <h3>{{ e.title }}</h3>
              <p>{{ e.place }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="contact">
        <div class="grid-bg" aria-hidden="true"></div>
        <div class="orb orb-c" aria-hidden="true"></div>
        <div class="wrap contact-inner reveal">
          <p class="sh-idx">06. what's next?</p>
          <h2>Let's build something <span class="grad">remarkable.</span></h2>
          <p class="contact-sub">Have a project, role or idea in mind? My inbox is open.</p>
          <div class="contact-term">
            <span class="p-path">~</span>$ mail <a [href]="'mailto:' + email">{{ email }}</a>
          </div>
          <div class="actions center">
            <button class="btn btn-primary" type="button" (click)="copyEmail()">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="copied ? icons.check : icons.copy"/></svg>{{ copied ? 'Copied!' : 'Copy email' }}</button>
            <a class="btn btn-outline" [href]="'tel:' + phone.replace('-', '')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.phone"/></svg>{{ phone }}</a>
          </div>
          <div class="socials center">
            <a [href]="githubUrl" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.github"/></svg>GitHub</a>
            <a *ngIf="linkedinUrl" [href]="linkedinUrl" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.linkedin"/></svg>LinkedIn</a>
            <a href="Shivam_Paliwal.pdf" download="Shivam_Paliwal_Resume.pdf">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.download"/></svg>Résumé</a>
          </div>
        </div>
        <footer class="wrap footer">
          <span>© {{ currentYear }} Shivam Paliwal</span>
          <span class="footer-mid">Built with Angular <span class="grad">&lt;/&gt;</span></span>
          <a href="#top">cd ~ ↑</a>
        </footer>
      </section>
    </main>
  `
})
export class AppComponent implements AfterViewInit, OnDestroy {
  currentYear = new Date().getFullYear();
  email = 'paliwalshivam93.vns@gmail.com';
  phone = '+91-7985015277';
  githubUrl = 'https://github.com/devnexus-sdp';
  /** Set to your LinkedIn profile URL to show LinkedIn links across the site. */
  linkedinUrl = '';
  copied = false;

  scrolled = false;
  menuOpen = false;
  activeSkill = -1;

  typedText = '';
  private roles = ['Solutions Engineer', 'Java & Spring Boot developer', 'Angular front-end builder', 'Open-source library author'];
  private typeTimer?: ReturnType<typeof setTimeout>;
  private observer?: IntersectionObserver;

  constructor(private zone: NgZone) {}

  icons = {
    github: 'M12 .5C5.73.5.67 5.56.67 11.83c0 5 3.24 9.25 7.74 10.75.57.1.78-.25.78-.55v-1.93c-3.15.69-3.81-1.52-3.81-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.52-2.52-.29-5.16-1.26-5.16-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.12 1.16a10.8 10.8 0 0 1 5.68 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.17 5.59.41.35.77 1.04.77 2.1v3.11c0 .3.21.66.79.55a11.34 11.34 0 0 0 7.73-10.75C23.33 5.56 18.27.5 12 .5Z',
    linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
    mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.2V17h16V7.2l-8 5.3-8-5.3ZM5.6 7 12 11.2 18.4 7H5.6Z',
    code: 'M8.7 16.6 4.1 12l4.6-4.6L7.3 6 1.3 12l6 6 1.4-1.4Zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4Z',
    download: 'M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3V3ZM4 18h16v2H4v-2Z',
    repo: 'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5a.5.5 0 0 0 0 1H20v3H6.5A2.5 2.5 0 0 1 4 19.5v-15ZM6 4.5v12.55c.16-.03.33-.05.5-.05H18V4H6.5a.5.5 0 0 0-.5.5Z',
    doc: 'M6 2h8l6 6v14H6V2Zm7 1.5V9h5.5L13 3.5ZM8 13h10v1.5H8V13Zm0 3.5h10V18H8v-1.5Z',
    box: 'M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3ZM5 9.7l6 3.3v6.6l-6-3.3V9.7Zm8 9.9V13l6-3.3v6.6l-6 3.3Z',
    copy: 'M8 3h11v13h-2V5H8V3Zm-3 4h11v14H5V7Zm2 2v10h7V9H7Z',
    check: 'm9 16.2-3.5-3.5L4 14.1l5 5 11-11-1.4-1.4L9 16.2Z',
    phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z'
  };

  nav = [
    { id: 'about', label: 'about' },
    { id: 'experience', label: 'experience' },
    { id: 'projects', label: 'work' },
    { id: 'skills', label: 'stack' },
    { id: 'contact', label: 'contact' }
  ];

  skills = [
    { name: 'Languages', file: 'languages.java', icon: '{ }', items: ['Java (Core & Advanced)', 'Java 8 Streams/Lambdas', 'JavaScript', 'SQL'] },
    { name: 'Frameworks', file: 'frameworks.xml', icon: '</>', items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Angular'] },
    { name: 'Databases', file: 'schema.sql', icon: '⛁', items: ['MySQL', 'Oracle', 'Schema design', 'Query optimization', 'Indexing'] },
    { name: 'Tools & infra', file: 'tools.yml', icon: '⚙', items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code', 'JHipster'] },
    { name: 'Practices & UI', file: 'practices.md', icon: '✓', items: ['Agile/Scrum', 'Code reviews', 'REST API design', 'Bootstrap', 'HTML5', 'CSS3'] }
  ];

  companies: Company[] = [
    {
      name: 'Ascent Risk & Resilience',
      meta: 'Enterprise Software Solutions · Gurgaon',
      roles: [
        {
          title: 'Solutions Engineer',
          dates: 'Jul 2025 – Present',
          points: [
            'Leading end-to-end development of RESTful APIs using Java and Spring Boot for enterprise-grade client applications.',
            'Designed and optimized complex MySQL and Oracle schemas, reducing query execution time by up to 30% through indexing and query restructuring.',
            'Mentored junior developers through structured code reviews, establishing team-wide coding standards and best practices.',
            'Led feature releases with zero rollback incidents through disciplined staging, QA collaboration, and feature-flag management.',
            'Collaborated with cross-functional teams to architect scalable backend modules consumed by Angular front-ends.'
          ],
          tags: ['Java', 'Spring Boot', 'MySQL', 'Oracle', 'Mentoring']
        },
        {
          title: 'Software Engineer I',
          dates: 'Jul 2024 – Jun 2025',
          points: [
            'Owned full-cycle feature development, building core modules for data management, workflow automation, and reporting dashboards.',
            'Reduced P95 API latency by ~25% through connection pool tuning, N+1 query elimination, and JPA fetch strategy optimization.',
            'Developed and maintained Angular components integrated with Spring Boot REST APIs.',
            'Delivered 10+ feature releases across enterprise environments through Agile sprints, QA collaboration, and rigorous testing.',
            'Performed database schema migrations and ensured data integrity across MySQL and Oracle environments.'
          ],
          tags: ['Spring Data JPA', 'Angular', 'Performance', 'Agile']
        },
        {
          title: 'Junior Software Engineer',
          dates: 'Jul 2023 – Jun 2024',
          points: [
            'Built and maintained RESTful endpoints for document management, notification systems, and workflow features.',
            'Improved average API response time by ~20% through query profiling and removing redundant database calls.',
            'Developed responsive Angular interfaces and integrated them with backend REST APIs.',
            'Worked with QA and UAT teams across multiple release cycles on defect resolution and go-live activities.',
            'Participated in Agile sprints, daily standups, and code reviews, delivering tasks on time every quarter.'
          ],
          tags: ['REST APIs', 'Angular', 'SQL', 'UAT']
        },
        {
          title: 'Trainee Engineer',
          dates: 'Jan 2023 – Jun 2023',
          points: [
            'Built internal tooling using Spring Boot and REST APIs; assisted senior engineers with API testing via Postman.',
            'Gained hands-on experience with Spring MVC, Hibernate, Angular, and Git through structured mentorship.'
          ],
          tags: ['Spring Boot', 'Hibernate', 'Postman', 'Git']
        }
      ]
    },
    {
      name: 'ICICI Bank Ltd',
      meta: 'Delhi-NCR',
      roles: [
        {
          title: 'Branch Sales Manager – Deputy Manager',
          dates: 'Jun 2019 – May 2022',
          points: [
            'Managed client relationships and business development across Wealth, Retail, and DMA channels.',
            'Used CRM software to track customer relationships, improving retention and satisfaction metrics.',
            'Handled data analysis and reporting in Excel and PowerPoint to support strategic decisions.'
          ],
          tags: ['Client relations', 'CRM', 'Data analysis']
        }
      ]
    }
  ];

  projects = [
    {
      name: 'Sticky Notes Library',
      kind: 'Angular · npm',
      description: 'A published Angular library with a standalone component for creating, editing and deleting rich-text notes linked to any page or record.',
      stat: null,
      highlights: [
        'Rich-text editing with Quill, UI built on PrimeNG',
        'View-only mode, customizable labels and messages',
        'Configurable REST service layer with a JHipster-style API contract'
      ],
      tags: ['Angular 16+', 'PrimeNG', 'Quill', 'RxJS', 'MIT'],
      links: [{ label: 'npm', url: 'https://www.npmjs.com/package/sticky-notes-lib' }],
      doc: 'docs/Sticky_Notes_Library_Documentation.pdf'
    },
    {
      name: 'Duplicate Check Annotation',
      kind: 'Spring Boot · Library',
      description: 'Entity-level duplicate prevention for JPA. Declare uniqueness rules on the entity and they are enforced automatically on every repository save.',
      stat: null,
      highlights: [
        '@CheckDuplicateEntity and @UniqueField annotations, enforced via Spring AOP',
        'Composite, conditional, nested-path and @ManyToMany collection rules',
        'Returns HTTP 409 Conflict; versions for Spring Boot 2 (javax) and 3 (jakarta)'
      ],
      tags: ['Spring Boot', 'Spring AOP', 'JPA Criteria', 'Java 17'],
      links: [{ label: 'GitHub', url: 'https://github.com/devnexus-sdp/duplicate_check_custom_annotation' }],
      doc: 'docs/Duplicate_Check_Annotation_Documentation.pdf'
    },
    {
      name: 'JHipster Entity Generator',
      kind: 'Developer tooling',
      description: 'Generates application entities straight from a JHipster JDL model, turning hours of repetitive boilerplate into a single fast step.',
      stat: { value: '4h → 2s', label: 'entity generation time' },
      highlights: [
        'JDL stays the single source of truth for the domain model',
        'Safe regeneration: re-running on an updated JDL keeps existing custom changes'
      ],
      tags: ['Java', 'JHipster', 'JDL', 'Automation'],
      links: [] as { label: string; url: string }[],
      doc: 'docs/JHipster_Entity_Generator_Documentation.pdf'
    }
  ];

  metrics = [
    { value: '30%', title: 'Faster queries', text: 'Up to 30% lower execution time from schema redesign, indexing and query restructuring on MySQL and Oracle.' },
    { value: '25%', title: 'Lower P95 latency', text: 'Connection pool tuning, N+1 elimination and better JPA fetch strategies.' },
    { value: '20%', title: 'Faster responses', text: 'Query profiling and removal of redundant database calls.' },
    { value: '10+', title: 'Feature releases', text: 'Shipped across enterprise environments through Agile sprints.' },
    { value: '0', title: 'Rollbacks', text: 'Disciplined staging, QA sign-off and feature flags on every release led.' },
    { value: '3+', title: 'Years engineering', text: 'From Trainee to Solutions Engineer at Ascent.' }
  ];

  education = [
    { years: '2017 – 2019', title: 'MBA – Marketing & Finance', place: 'School of Management Sciences, Varanasi' },
    { years: '2010 – 2014', title: 'B.Tech – Electronics & Communication', place: 'Kashi Institute of Technology, Varanasi' },
    { years: 'Certification', title: 'Java Full Stack Development', place: 'Ducat India' }
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 24;
  }

  /** Short decorative "commit hash" for a role, stable across renders. */
  hash(s: string): string {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
  }

  langColor(i: number): string {
    return ['#3ddc97', '#22d3ee', '#a78bfa', '#f472b6', '#fbbf24', '#60a5fa'][i % 6];
  }

  private startTyping(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { Promise.resolve().then(() => (this.typedText = this.roles[0])); return; }
    let r = 0, c = 0, deleting = false;
    const tick = () => {
      const word = this.roles[r];
      c += deleting ? -1 : 1;
      let delay = deleting ? 35 : 70;
      if (!deleting && c === word.length) { deleting = true; delay = 1800; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % this.roles.length; delay = 350; }
      this.zone.run(() => (this.typedText = word.slice(0, c)));
      this.typeTimer = setTimeout(tick, delay);
    };
    this.zone.runOutsideAngular(() => (this.typeTimer = setTimeout(tick, 600)));
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 900) this.menuOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuOpen = false;
  }

  ngAfterViewInit(): void {
    this.startTyping();
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    document.documentElement.classList.add('reveal-ready');
    this.observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); this.observer?.unobserve(e.target); }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => this.observer!.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    clearTimeout(this.typeTimer);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    } catch {
      window.location.href = 'mailto:' + this.email;
    }
  }
}

bootstrapApplication(AppComponent).catch(err => console.error(err));
