import workspaceImage from './assets/workspace.jpg'
import workspaceSmallImage from './assets/workspace-768.jpg'
import InstallButton from './InstallButton'
import { useTheme } from './theme'

const githubProfile = 'https://github.com/lyudmilpetrov'
const repositoryUrl = `${githubProfile}/portfolio-app`
const clientSideAiUrl = 'https://lyudmilpetrov.github.io/client-side-free-ai/'

const liveProjects = [
  {
    title: 'Client-Side Free AI',
    description: 'Free AI demos that run in the browser.',
    url: clientSideAiUrl,
  },
  {
    title: 'ePermitsMV',
    description: 'Online permitting for the City of Mountain View, California.',
    url: 'https://epermits.mountainview.gov/',
  },
  {
    title: 'Sella Health',
    description: 'Sella Health’s web application.',
    url: 'https://app.sellahealth.com/',
  },
]

const iconPaths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  external: 'M6 18 18 6M8 6h10v10',
  up: 'M12 20V4m-6 6 6-6 6 6',
  sun: 'M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20.9 14.5A9 9 0 0 1 9.5 3.1a9 9 0 1 0 11.4 11.4Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16',
}

function Icon({ name, className = 'size-4' }: { name: keyof typeof iconPaths; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={theme === 'dark'}
      onClick={toggleTheme}
      className="flex min-h-11 shrink-0 cursor-pointer items-center gap-0.5 rounded-full border border-line bg-surface p-1 text-muted motion-safe:transition-colors hover:border-accent"
    >
      <span className="grid size-8 place-items-center rounded-full bg-tint text-accent dark:bg-transparent dark:text-muted">
        <Icon name="sun" />
      </span>
      <span className="grid size-8 place-items-center rounded-full dark:bg-tint dark:text-accent">
        <Icon name="moon" />
      </span>
    </button>
  )
}

function ProjectPreview() {
  return (
    <div aria-hidden="true" className="project-preview grid min-h-56 place-items-center overflow-hidden p-8 sm:min-h-65">
      <div className="w-full max-w-72 -rotate-4 rounded-xl border border-white/20 bg-[#223e35] shadow-[0_18px_45px_#102c23]">
        <div className="flex gap-1.5 border-b border-white/15 px-4 py-3.5">
          <span className="size-1.5 rounded-full bg-[#c6d9b0]" />
          <span className="size-1.5 rounded-full bg-[#819d7d]" />
          <span className="size-1.5 rounded-full bg-[#5c7b64]" />
        </div>
        <div className="flex items-center gap-5 px-5 py-6">
          <div className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#c6d9b0] text-[#223e35] sm:size-17">
            <Icon name="code" className="size-7" />
          </div>
          <div className="grid w-full gap-2.5">
            <span className="h-2 w-4/5 rounded-full bg-[#c6d9b0]" />
            <span className="h-1.5 w-full rounded-full bg-[#668a73]" />
            <span className="h-1.5 w-3/5 rounded-full bg-[#668a73]" />
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div id="top">
      <a href="#main" className="skip-link rounded-full bg-action px-5 py-3 font-semibold text-on-action">
        Skip to content
      </a>

      <header className="site-header sticky top-0 z-10 border-b border-line bg-page">
        <div className="mx-auto flex min-h-16 max-w-300 items-center justify-between gap-3 px-5 sm:px-8 md:min-h-19 lg:px-12">
          <a href="#top" className="flex min-h-11 shrink-0 items-center gap-3 rounded-md font-semibold" aria-label="Lyudmil Petrov, home">
            <span className="grid size-9 place-items-center rounded-[0.65rem] bg-action text-xs font-bold tracking-wide text-on-action" aria-hidden="true">LP</span>
            <span className="hidden sm:inline">Lyudmil Petrov</span>
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-1 text-sm font-medium text-muted sm:gap-4">
            <a href="#work" className="flex min-h-11 items-center rounded-md px-2.5 hover:text-ink">Work</a>
            <a href="#about" className="flex min-h-11 items-center rounded-md px-2.5 hover:text-ink">About</a>
          </nav>
          <ThemeSwitch />
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-300 px-5 sm:px-8 lg:px-12">
        <section aria-labelledby="intro-title" className="grid items-center gap-7 pt-9 pb-10 sm:gap-9 sm:pt-16 sm:pb-18 lg:grid-cols-[1fr_0.91fr] lg:gap-16 lg:pt-18 lg:pb-21">
          <div>
            <p className="mb-5 flex items-center gap-2.5 text-xs font-bold tracking-[0.19em] text-accent uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              Web development
            </p>
            <h1 id="intro-title" className="font-display text-[clamp(3.65rem,15vw,5.3rem)] leading-[0.9] tracking-[-0.028em] sm:text-[clamp(5.3rem,10vw,6.75rem)] lg:text-[clamp(5rem,8.75vw,7.5rem)] lg:leading-[0.87]">
              Building for <em className="block text-accent">the web.</em>
            </h1>
            <p className="mt-5 max-w-[39ch] text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
              I’m Lyudmil Petrov. I build web applications with React, TypeScript, and .NET.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-8 sm:gap-x-5">
              <a href="#work" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-action px-5 text-sm font-semibold text-on-action motion-safe:transition-colors hover:bg-action-hover">
                Explore my work <Icon name="arrow" />
              </a>
              <a href={githubProfile} className="inline-flex min-h-12 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
                GitHub <Icon name="external" className="size-3.5" />
              </a>
              <InstallButton />
            </div>
          </div>

          <div className="aspect-[1.55] overflow-hidden rounded-2xl border border-line bg-tint sm:aspect-[1.45] sm:rounded-[1.35rem] lg:aspect-[1.08]">
            <img
              src={workspaceImage}
              srcSet={`${workspaceSmallImage} 768w, ${workspaceImage} 1254w`}
              sizes="(min-width: 75rem) 496px, (min-width: 64rem) 44vw, (min-width: 40rem) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              alt=""
              className="block size-full object-cover object-center"
              width="1254"
              height="1254"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-4 border-t border-line pt-8 pb-12 sm:scroll-mt-6 sm:pt-13 sm:pb-18">
          <h2 id="work-title" className="mb-5 font-display text-[2.65rem] leading-none sm:mb-8 sm:text-6xl">Selected work</h2>
          <ul className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {liveProjects.map(({ title, description, url }) => (
              <li key={url}>
                <a href={url} className="group flex h-full min-h-27 items-start justify-between gap-3 rounded-2xl border border-line bg-surface p-5 motion-safe:transition-colors hover:border-accent sm:rounded-[1.35rem] sm:p-7">
                  <div>
                    <h3 className="font-display text-[2rem] leading-none">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-tint text-accent motion-safe:transition-colors group-hover:bg-action group-hover:text-on-action">
                    <Icon name="external" className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <article className="grid overflow-hidden rounded-[1.35rem] border border-line bg-surface md:grid-cols-[0.92fr_1fr]">
            <ProjectPreview />
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:px-11 lg:py-8">
              <h3 className="font-display text-[2.75rem] leading-none">Portfolio app</h3>
              <p className="mt-3 max-w-[43ch] leading-relaxed text-muted">
                A personal site built with React and TypeScript, with an ASP.NET Core API in the same solution.
              </p>
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                {['React', 'TypeScript', 'ASP.NET Core'].map((technology) => (
                  <li key={technology} className="rounded-full border border-line bg-tint px-3 py-1 text-xs font-semibold text-accent">
                    {technology}
                  </li>
                ))}
              </ul>
              <a href={repositoryUrl} className="mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-md text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
                View source <Icon name="external" className="size-3.5" />
              </a>
            </div>
          </article>
        </section>

        <section id="about" aria-labelledby="about-title" className="grid scroll-mt-4 gap-5 border-t border-line pt-8 pb-12 sm:scroll-mt-6 sm:py-14 md:grid-cols-[1fr_2fr] md:gap-10">
          <h2 id="about-title" className="font-display text-[2.65rem] leading-none sm:text-6xl">About me</h2>
          <div className="max-w-[66ch] space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-ink">
              AI enthusiast building zero-to-low-cost AI solutions where large language models (LLMs) run entirely client-side—offline, in the browser, and even on mobile devices. I’m passionate about making AI practical, private, and affordable. Visit my site to{' '}
              <a href={clientSideAiUrl} className="rounded-sm font-semibold text-accent underline underline-offset-4 hover:decoration-2">
                explore free client-side AI in action
              </a>.
            </p>
            <p>
              I bring value beyond the formal scope of a job description. In many of my previous roles, I have led innovative initiatives that improved performance, streamlined workflows, and made day-to-day work easier for the entire team.
            </p>
            <p>
              As a self-employed contractor, I have collaborated with several notable organizations. At the City of Mountain View, California, I helped unify diverse internal applications into a cohesive cloud-based system, reflecting my commitment to innovation, efficiency, and maintainability. At Aloysius Butler &amp; Clark, I rebuilt platforms using modern .NET infrastructure and AWS, demonstrating both adaptability and strong technical depth.
            </p>
            <p>
              At Pathway Health Corp., I led the development of an application focused on health data management. This work involved AWS Lambda, Azure Functions, React, and modern .NET technologies to support real-time and historical data collection by consuming Fitbit APIs and GraphQL APIs from Canada’s largest healthcare provider. That experience further strengthened my expertise in complex data integration, cloud architecture, and scalable application design.
            </p>
            <p>
              At Severn Trent Services, a leading UK utility provider, I played a key role in building a public RESTful API service in Azure, further showcasing my proficiency in API development and cloud-based solutions.
            </p>
            <p>
              At TriNet, I was instrumental in developing a health and workers’ compensation claims system, highlighting my ability to deliver large-scale, industry-specific software solutions. This experience sharpened my ability to design reliable, tailored systems for complex healthcare and enterprise requirements.
            </p>
            <p>
              Outside of work, I am passionate about nature and enjoy hiking, biking, skiing, snorkeling, and traveling. I am also an avid chess player and a fan of historical documentaries. These interests reflect the same curiosity, discipline, and love of problem-solving that I bring to software development every day.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer border-t border-line">
        <div className="mx-auto flex min-h-19 max-w-300 flex-wrap items-center justify-between gap-3 px-5 text-sm text-muted sm:px-8 lg:px-12">
          <span className="font-medium">Lyudmil Petrov</span>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-accent hover:underline hover:underline-offset-4">
            Back to top <Icon name="up" className="size-3.5" />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
