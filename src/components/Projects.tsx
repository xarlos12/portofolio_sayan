import { projects, github } from '../data/portfolio.ts'

const artwork = [
  <g>
    <circle cx="232" cy="62" r="34" fill="#ffcd63"/>
    <path d="M40 157 119 52l43 53 26-28 77 80Z" fill="#a996ee"/>
    <path d="m91 89 28-37 30 37-20-7-11 11-10-11Z" fill="white"/>
    <path d="M8 170q86-90 313-5v25H8Z" fill="#65bc98"/>
    <path d="M140 114h98v51h-98Z" fill="#fff2cf"/>
    <path d="m126 121 56-57h49l32 57h-41l-40-42-41 42Z" fill="#ff885e"/>
    <path d="M182 79l40 42v44h-81v-44Z" fill="#ffe5ac"/>
    <path d="M171 165v-34h20v34" fill="#885955"/><circle cx="181" cy="111" r="8" fill="white"/>
    <path d="M0 185q120-33 220-17t140-10v50H0Z" fill="#a8df85"/>
    <path d="m264 163 20-59 21 59ZM52 171l15-47 17 47Z" fill="#40866d"/>
  </g>,
  <g>
    <path d="M0 65h70l50 40m121 5 45 43h74M0 147h65l69-52m100 0 58-50h68" fill="none"/>
    {[118,83,48].map((y,i)=><g key={y} transform={'translate(180 '+y+')'}>
      <path d="M-80 25v16l80 36 80-36V25" fill="#8364df"/>
      <path d="M-80 25 0-10l80 35L0 61Z" fill={['#9deac9','#fff4d6','#b7a2ff'][i]}/>
      <path d="M48 47l14-6"/>
    </g>)}
    <path d="m152 73 15-7m-2 13 15-7m-2 13 30-14" />
    {[[70,65],[286,153],[65,147],[292,45]].map(([x,y])=><circle key={x} cx={x} cy={y} r="9" fill="#ffc75a"/>)}
  </g>,
  <g>
    <path d="M165 97q0-24 24-24h78q24 0 24 24v35q0 24-24 24v25l-33-25h-45q-24 0-24-24Z" fill="#9af1cc"/>
    <path d="M71 66q0-28 28-28h109q28 0 28 28v43q0 28-28 28h-76l-38 30v-30q-23 0-23-28Z" fill="#fff9e9"/>
    <path d="M128 72v14m50-14v14m-42 17q17 19 34 0" strokeWidth="7" fill="none"/>
    <path d="M266 12q3 22 21 24-18 3-21 23-4-20-21-23 17-2 21-24ZM50 116l7 14 13 6-13 6-7 14-6-14-13-6 13-6Z" fill="#ffcd54"/>
  </g>
]

export function Projects() {
  return <section id="projects"><div className="wrap">
    <div className="bar"><h2>Selected projects</h2><a href={github}>GitHub ↗</a></div>
    <div className="cards">{projects.map((project,index) => <article key={project.title}>
      <svg viewBox="0 0 360 200" aria-hidden="true" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" strokeWidth="3.5">{artwork[index]}</svg>
      <div className="copy"><small>{project.date}</small><h3>{project.title}</h3>
      <p>{project.work}</p>
      <ul>{project.stack.split(' · ').map(tool=><li key={tool}>{tool}</li>)}</ul>
      {Object.entries(project.links).map(([label,url])=><a key={label} href={url} aria-label={label+' for '+project.title}>{label} ↗</a>)}</div>
    </article>)}</div>
  </div></section>
}
