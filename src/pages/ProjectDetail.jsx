/* ------------------------------------------------------------------
   Project detail page: location, area, duration, photos, before/after.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { findProject } from '../data/projects'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { useParams } from 'react-router-dom'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = findProject(id)

  const isPlaceholder = project?.id.includes('PLACEHOLDER') || !project

  if (!project) {
    return (
      <>
        <Head title="Project not found" path="/projects" />
        <main className="px-4 py-16 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-[var(--color-foreground)]">
              Project not found
            </h1>
            <p className="mt-4 text-[var(--color-muted)]">
              The project you requested does not exist.
            </p>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Head
        title={project.name}
        description={project.description}
        path={`/projects/${project.id}`}
      />
      <BusinessSchema />
      <main className="relative">
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <nav className="mb-6 text-xs text-[var(--color-muted-foreground)]">
              <a href="/projects" className="hover:underline">
                Projects
              </a>{' '}
              <span aria-hidden="true">›</span>{' '}
              <span className="text-[var(--color-foreground)] font-medium">
                {project.name}
              </span>
            </nav>

            {isPlaceholder ? (
              <PlaceholderCard project={project} />
            ) : (
              <RealProjectCard project={project} />
            )}
          </div>
        </section>
      </main>
    </>
  )
}

function PlaceholderCard({ project }) {
  return (
    <div className="border border-[var(--color-border)] rounded-xl overflow-hidden flex flex-col lg:flex-row">
      <div className="lg:w-1/2">
        <div className="h-full min-h-72 rounded-l-xl bg-[var(--color-primary)] relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="absolute inset-x-[18%] bottom-[12%] h-[55%] border-[8px] border-[var(--color-accent)] bg-white/5" />
        </div>
      </div>
      <div className="p-6 lg:p-8">
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="inline-flex items-center rounded-md border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted-foreground)]">
            {project.type}
          </span>
          <span className="inline-flex items-center rounded-md border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted-foreground)]">
            {project.status}
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] mb-3">
          {project.name}
        </h1>
        <dl className="space-y-3 text-sm text-[var(--color-muted)]">
          <div className="flex justify-between border-b border-[var(--color-border)]/50 pb-2">
            <dt className="text-[var(--color-muted-foreground)]">Location</dt>
            <dd>{project.location}</dd>
          </div>
          <div className="flex justify-between border-b border-[var(--color-border)]/50 pb-2">
            <dt className="text-[var(--color-muted-foreground)]">Area</dt>
            <dd>{project.area}</dd>
          </div>
          <div className="flex justify-between border-b border-[var(--color-border)]/50 pb-2">
            <dt className="text-[var(--color-muted-foreground)]">Duration</dt>
            <dd>{project.duration}</dd>
          </div>
        </dl>
        <div className="mt-6 pt-6 border-t border-[var(--color-border)]/50">
          <h3 className="font-semibold text-[var(--color-foreground)] mb-2">
            Description
          </h3>
          <p className="text-[var(--color-muted)] leading-relaxed">
            {project.description}
          </p>
        </div>
        <div className="mt-8">
          <WhatsAppButton
            context={`project detail — ${project.name}`}
            label={`Discuss ${project.name} on WhatsApp`}
            variant="outline"
            size="md"
            className="w-full"
          />
        </div>
      </div>
    </div>
  )
}

function RealProjectCard({ project }) {
  const hasGallery = project.images.length > 1

  return (
    <div className="space-y-8">
      <div className={hasGallery ? 'space-y-8' : 'grid md:grid-cols-2 gap-6'}>
        <div className={hasGallery ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
          {project.images.map((image, i) => (
            <figure key={image.src} className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]">
              <ImagePlaceholder
                src={image.src}
                label={image.alt}
                alt={image.alt}
                fit={image.fit}
                width={600}
                height={420}
                className={`aspect-[4/3] ${image.fit === 'contain' ? 'bg-white' : ''}`}
              />
              <figcaption className="px-3 py-2 text-sm text-[var(--color-muted)]">
                {image.caption || `${project.name} photo ${i + 1}`}
              </figcaption>
            </figure>
          ))}
        </div>
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center rounded-md border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted-foreground)]">
              {project.type}
            </span>
            <span className="inline-flex items-center rounded-md border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted-foreground)]">
              {project.status}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] mb-3">
            {project.name}
          </h1>
          <dl className="space-y-3 text-sm text-[var(--color-muted)]">
            <div className="flex justify-between border-b border-[var(--color-border)]/50 pb-2">
              <dt className="text-[var(--color-muted-foreground)]">Location</dt>
              <dd>{project.location}</dd>
            </div>
            <div className="flex justify-between border-b border-[var(--color-border)]/50 pb-2">
              <dt className="text-[var(--color-muted-foreground)]">Area</dt>
              <dd>{project.area}</dd>
            </div>
            <div className="flex justify-between border-b border-[var(--color-border)]/50 pb-2">
              <dt className="text-[var(--color-muted-foreground)]">Duration</dt>
              <dd>{project.duration}</dd>
            </div>
          </dl>
          <div className="mt-6 pt-6 border-t border-[var(--color-border)]/50">
            <h3 className="font-semibold text-[var(--color-foreground)] mb-2">
              Description
            </h3>
            <p className="text-[var(--color-muted)] leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </div>

      {project.beforeAfter && (
        <section className="border border-[var(--color-border)] rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 gap-4 bg-[var(--color-background)]">
            <ImagePlaceholder
              label={`[Placeholder] Before — ${project.name}`}
              width={600}
              height={400}
              src={project.beforeAfter.before}
            />
            <ImagePlaceholder
              label={`[Placeholder] After — ${project.name}`}
              width={600}
              height={400}
              src={project.beforeAfter.after}
            />
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs text-center text-[var(--color-muted-foreground)]">
            <span>Before</span>
            <span>After</span>
          </div>
        </section>
      )}

      <WhatsAppButton
        context={`project detail — ${project.name}`}
        label={`Discuss ${project.name} on WhatsApp`}
        variant="outline"
        size="md"
        className="w-full"
      />
    </div>
  )
}
