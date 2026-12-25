/* ------------------------------------------------------------------
   Projects gallery — filterable by type and status.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { projects, projectTypes, projectStatuses } from '../data/projects'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { useState, useMemo } from 'react'

export default function Projects() {
  const [typeFilter, setTypeFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const typeMatch =
        typeFilter === 'All' || p.type === typeFilter || p.type.includes(typeFilter)
      const statusMatch =
        statusFilter === 'All' ||
        p.status === statusFilter ||
        p.status.includes(statusFilter)
      return typeMatch && statusMatch
    })
  }, [typeFilter, statusFilter])

  const hasRealProjects = projects.length > 0

  return (
    <>
      <Head
        title="Projects"
        description="Our construction projects gallery, filterable by type and status."
        path="/projects"
      />
      <BusinessSchema />
      <main className="relative">
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
                  Projects
                </h1>
                <p className="mt-2 text-[var(--color-muted)]">
                  Our gallery, filterable by type and status. Each project
                  has its own detail page.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <WhatsAppButton
                  context="projects enquiry"
                  label="Ask about projects on WhatsApp"
                  variant="outline"
                  size="sm"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="flex flex-wrap gap-2">
                <span className="shrink-0 text-[var(--color-muted-foreground)] text-sm font-medium align-top">
                  Type:
                </span>
                {projectTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    aria-pressed={typeFilter === t}
                    className="px-3 py-1.5 rounded-md text-sm border transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="shrink-0 text-[var(--color-muted-foreground)] text-sm font-medium align-top">
                  Status:
                </span>
                {projectStatuses.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    aria-pressed={statusFilter === s}
                    className="px-3 py-1.5 rounded-md text-sm border transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery or placeholder */}
            {hasRealProjects ? (
              <Gallery projects={filtered} />
            ) : (
              <PlaceholderGallery />
            )}
          </div>
        </section>
      </main>
    </>
  )
}

function Gallery({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] px-6 py-12 text-center">
        <h2 className="font-semibold text-[var(--color-foreground)]">
          No projects match these filters
        </h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Try a different project type or status.
        </p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {projects.map((project) => (
        <article key={project.id} className="group border border-[var(--color-border)] rounded-xl overflow-hidden">
          <ImagePlaceholder
            src={project.images[0].src}
            label={project.name}
            alt={project.images[0].alt}
            fit={project.images[0].fit}
            width={500}
            height={340}
            className={project.images[0].fit === 'contain' ? 'aspect-[4/3] bg-white' : ''}
          />
          <div className="p-4">
            <h3 className="font-semibold text-[var(--color-foreground)]">
              {project.name}
            </h3>
            <p className="text-xs text-[var(--color-muted-foreground)] mb-3">
              {project.type} • {project.status}
            </p>
            <p className="text-sm text-[var(--color-muted)] line-clamp-2 mb-4">
              {project.description}
            </p>
            <a
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-accent)] hover:underline"
            >
              View details
              <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}

function PlaceholderGallery() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center rounded-2xl border-2 border-dashed border-[var(--color-border)] bg-[var(--color-background)]/50">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10 text-2xl text-[var(--color-accent)]">+</div>
      <h3 className="mt-6 font-semibold text-[var(--color-foreground)]">
        Portfolio update in progress
      </h3>
      <p className="mt-2 text-[var(--color-muted)] max-w-xs">
        Completed project photographs will be published here soon. For examples
        of similar work and recent references, contact our team directly.
      </p>
      <div className="mt-8">
        <WhatsAppButton
          context="project gallery enquiry"
          label="Ask about our projects on WhatsApp"
          variant="outline"
        />
      </div>
    </div>
  )
}
