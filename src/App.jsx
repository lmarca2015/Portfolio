import React from 'react'

const projects = [
  {
    company: 'Consubanco · BiBanking',
    role: 'Senior Mobile Developer',
    tech: 'React Native, Android, iOS, Kotlin, Swift, Firebase',
    description:
      'Led modernization of shared banking modules, improved architecture, and worked on performance, security and CI/CD for Android and iOS apps.',
    link: '#',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/80/d3/a180d32b-777c-f9fc-421e-af73b801ecf6/Placeholder.mill/400x400bb-75.webp'
  },
  {
    company: 'DopeHouse Live',
    role: 'Founder · iOS & Android',
    tech: 'SwiftUI, AVKit, Kotlin, Media3, GraphQL',
    description:
      'Music streaming side–project with custom audio/video player, queue management, background playback and analytics integration.',
    link: '#',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/14/e1/82/14e1828d-eab6-ff8b-7f9a-cc3705a35bc5/Placeholder.mill/400x400bb-75.webp'
  },
  {
    company: 'Dipois',
    role: 'Mobile Engineer',
    tech: 'SwiftUI, KMP, Compose Multiplatform, Firebase',
    description:
      'Social app focused on local events and groups, with custom design system, auth, feeds and camera flows.',
    link: '#'
  }
]

const skills = [
  'iOS · Swift / SwiftUI / UIKit',
  'Android · Kotlin / Compose',
  'React Native · Architecture & Performance',
  'Flutter · Dart',
  'Media Streaming · AVPlayer / Media3 / HLS',
  'Testing · XCTest, JUnit, CI',
  'Clean Architecture · SOLID, MVVM'
]

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white font-semibold">
              LM
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                Luis Marca
              </span>
              <span className="text-xs text-slate-500">
                Senior Mobile Engineer · iOS · Android
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#projects" className="hover:text-slate-900">
              Projects
            </a>
            <a href="#skills" className="hover:text-slate-900">
              Skills
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
            <a
              href="#resume"
              className="rounded-full bg-primary px-4 py-2 text-white text-sm font-semibold shadow-sm hover:bg-blue-600"
            >
              Resume
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-4 py-10 space-y-12">
        <section className="grid gap-8 md:grid-cols-[2fr,1.2fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
              Mobile Engineering · Streaming · Banking
            </p>
            <h1 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Senior Mobile Engineer focused on high‑quality iOS & Android
              experiences.
            </h1>
            <p className="mt-4 text-sm md:text-base text-slate-600 max-w-xl">
              I design and build scalable mobile apps for fintech, streaming and
              social products – with a strong focus on architecture, testing and
              performance across iOS, Android, React Native and Flutter.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-800">
              Quick Snapshot
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Experience</dt>
                <dd className="font-medium text-slate-800">
                  9+ years mobile dev
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Platforms</dt>
                <dd className="font-medium text-slate-800">
                  iOS · Android · RN · Flutter
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Domains</dt>
                <dd className="font-medium text-slate-800">
                  Banking, Streaming, Social
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Location</dt>
                <dd className="font-medium text-slate-800">Remote · LATAM</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 text-center md:text-left">
            Project Portfolio
          </h2>

          <div className="space-y-4 rounded-2xl bg-sky-50/80 p-4 md:p-6 border border-sky-100">
              {projects.map((project, index) => (
                <article
                  key={project.company}
                  className="rounded-xl bg-white p-5 md:p-6 shadow-sm border border-slate-100"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <img src={project.image} alt={project.company} className="w-10 h-10 rounded-full" />
                      <h3 className="text-base md:text-lg font-semibold text-slate-900">
                        {project.company}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-500">
                        {project.role}
                      </p>
                      <p className="mt-3 text-xs md:text-sm">
                        <span className="font-semibold">Technologies: </span>
                        {project.tech}
                      </p>
                      <p className="mt-2 text-xs md:text-sm text-slate-600 max-w-3xl">
                        <span className="font-semibold">Description: </span>
                        {project.description}
                      </p>
                    </div>
                  </div>
                <div className="mt-4 text-xs md:text-sm">
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700"
                  >
                    <span>View Project</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-5">
          <h2 className="text-xl font-bold text-slate-900 text-center md:text-left">
            Skills & Tech Stack
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {skills.map(skill => (
              <div
                key={skill}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
              >
                <span className="text-slate-700">{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-slate-900">Contact</h2>
          <p className="mt-2 text-sm text-slate-600 max-w-xl">
            Open to remote roles focused on mobile development, architecture and
            streaming/banking products. Feel free to reach out for opportunities
            or collaboration.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              href="mailto:your.email@example.com"
              className="rounded-full bg-primary px-4 py-2 font-semibold text-white hover:bg-blue-600"
            >
              Email Me
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100"
            >
              GitHub
            </a>
          </div>
        </section>

        {/* Resume Anchor */}
        <section id="resume" className="pb-10 pt-4 text-center text-xs text-slate-500">
          Add your resume link here later (PDF or Notion).
        </section>
      </main>
    </div>
  )
}
