import { name, email, github, linkedin, resume, experience, skills, education } from './data/portfolio.ts'
import { Projects } from './components/Projects.tsx'

function Brand() {
  return <a className="brand" href="#top" aria-label="Back to top"><img src="/favicon.svg" width="38" height="38" alt=""/> {name.split(" ")[0]}<span>.</span></a>
}

export function App() {
  return <div id="top">
    <header><div className="wrap bar">
      <Brand/>
      <nav><a href="#projects">Projects</a><a href="#about">About</a><a href="#skills">Skills</a></nav>
      <a className="button dark" href="#contact">Get in touch ↗</a>
    </div></header>
    <main>
      <div className="wrap hero">
        <div>
          <div className="label"><i/>Full-stack developer</div>
          <h1>{name.split(" ")[0]}<br/><span>{name.split(" ").slice(1).join(" ")}</span>.</h1>
          <p>I build full-stack web apps, network tools and AI chatbots. I study Biochemical Engineering at Jadavpur University.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects ↓</a>
            <a className="button" href={resume} download><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6"/></svg>Résumé</a>
          </div>
        </div>
        <img className="desk" src="/desk.svg" width="540" height="460" alt=""/>
      </div>
      <Projects/>
      <section id="about" className="wrap">
        <h2>About me</h2>
        <div className="columns">
          <div><h3>Experience</h3>
            {experience.map(job => <article key={job.company}>
              <small>{job.date} · {job.location}</small>
              <h4>{job.role}</h4><strong>{job.company}</strong><p>{job.summary}</p>
            </article>)}
          </div>
          <div><h3>Education</h3>
            {education.map(item => <article key={item.school}>
              <small>{item.date} · {item.location}</small>
              <h4>{item.school}</h4>{item.degree} · GPA {item.gpa}
            </article>)}
          </div>
        </div>
      </section>
      <section id="skills" className="wrap"><h2>Skills</h2>
        <dl>{Object.entries(skills).map(([group,list]) => <div key={group}>
          <dt>{group}</dt><dd>{list}</dd>
        </div>)}</dl>
      </section>
    </main>
    <footer id="contact"><div className="wrap">
      <h2>Get in touch</h2><a className="email" href={'mailto:'+email}>{email} ↗</a>
      <div className="bar"><strong>{name}</strong><a href={github}>GitHub ↗</a><a href={linkedin}>LinkedIn ↗</a><a href="#top">Top ↑</a></div>
    </div></footer>
  </div>
}
