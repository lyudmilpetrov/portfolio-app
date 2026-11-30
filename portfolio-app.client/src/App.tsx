import workspaceImage from './assets/workspace.jpg'
import { useTheme } from './theme'

const githubProfile = 'https://github.com/lyudmilpetrov'
const repositoryUrl = `${githubProfile}/portfolio-app`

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

      <header className="border-b border-line">
        <div className="mx-auto flex min-h-19 max-w-300 items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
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
        <section aria-labelledby="intro-title" className="grid items-center gap-9 pt-12 pb-14 sm:pt-16 sm:pb-18 lg:grid-cols-[1fr_0.91fr] lg:gap-16 lg:pt-18 lg:pb-21">
          <div>
            <p className="mb-5 flex items-center gap-2.5 text-xs font-bold tracking-[0.19em] text-accent uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              Web development
            </p>
            <h1 id="intro-title" className="font-display text-[clamp(4.25rem,8.75vw,7.5rem)] leading-[0.87] tracking-[-0.028em]">
              Building for <em className="block text-accent">the web.</em>
            </h1>
            <p className="mt-7 max-w-[39ch] text-base leading-relaxed text-muted sm:text-lg">
              I’m Lyudmil Petrov. I build web applications with React, TypeScript, and .NET.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#work" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-action px-5 text-sm font-semibold text-on-action motion-safe:transition-colors hover:bg-action-hover">
                Explore my work <Icon name="arrow" />
              </a>
              <a href={githubProfile} className="inline-flex min-h-12 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
                GitHub <Icon name="external" className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="aspect-[1.32] overflow-hidden rounded-[1.35rem] border border-line bg-tint sm:aspect-[1.45] lg:aspect-[1.08]">
            <img
              src={workspaceImage}
              alt=""
              className="block size-full object-cover object-center"
              width="1254"
              height="1254"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-6 border-t border-line pt-10 pb-14 sm:pt-13 sm:pb-18">
          <h2 id="work-title" className="mb-6 font-display text-5xl leading-none sm:mb-8 sm:text-6xl">Selected work</h2>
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

        <section id="about" aria-labelledby="about-title" className="grid scroll-mt-6 gap-4 border-t border-line pt-10 pb-12 sm:gap-7 sm:py-14 md:grid-cols-[0.92fr_1fr]">
          <h2 id="about-title" className="font-display text-5xl leading-none sm:text-6xl">About me</h2>
          <p className="max-w-[48ch] text-base leading-relaxed text-muted sm:text-lg">
            This site is where I share projects and experiment with the tools behind them. You can follow the source code from the first component to the GitHub Actions workflow that publishes it.
          </p>
        </section>
      </main>

      <footer className="border-t border-line">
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
