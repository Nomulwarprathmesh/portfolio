import { Suspense } from "react";

// Ensure this is a SERVER component (no "use client").


type Project = {
  id: number;
  title: string;
  desc: string;
  image: string;
  link: string | null;
  createdAt: string;
};


function ProjectCard({ project }: { project: Project }) {
  return (
<a
      href={project.link ?? undefined}
      target={project.link ? "_blank" : "_self"}
      rel="noopener noreferrer"
      className="group rounded-2xl border border-[#D4755A]/10 bg-white/50 p-6 shadow-[0_8px_24px_rgba(212,117,90,0.08)] backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(212,117,90,0.14)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-[#1A1A1A]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/70 line-clamp-3">
            {project.desc}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#D4755A]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#D4755A]">
          Open
        </span>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-black/5">
        {/* Using a plain <img> to avoid needing Next image loader config */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img

          src={project.image}
          alt={project.title}
          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    </a>
  );
}

function ProjectList({ projects }: { projects: Project[] }) {
  return (

    <section
      id="projects"
      className="relative flex items-center justify-center overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-40 xl:px-24"
    >
      {/* Container */}
      <div className="relative mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="inline-flex rounded-full border border-[#1A1A1A]/10 bg-white/40 px-6 py-2 text-xs font-bold uppercase tracking-[0.34em] text-[#D4755A] shadow-sm">
            Build Log
          </span>

          <h2 className="mt-8 max-w-3xl text-3xl font-black leading-[1.1] tracking-[-0.02em] text-[#1A1A1A] sm:text-4xl lg:text-6xl">
            Nothing&apos;s finished.
            <br />
            <span className="text-[#D4755A]">
              Yet
              <span className="inline-block w-0.75 translate-y-0.5 animate-pulse bg-[#D4755A] ml-1 h-[0.85em]" />
            </span>
          </h2>

          <p className="mt-8 max-w-160 text-base leading-relaxed text-[#1A1A1A]/70 sm:text-lg">
            I&apos;d rather show you what I&apos;m actually building than pad this
            page with old work. Everything below is either in progress right
            now or next in line — real code, tracked openly, no dead demos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.length === 0 ? (
            <div className="sm:col-span-2 lg:col-span-4 rounded-2xl border border-[#D4755A]/10 bg-white/40 p-8 text-center text-[#1A1A1A]/70">
              No projects yet.
            </div>
          ) : (
            projects
              .slice(0, 4)
              .map((project) => <ProjectCard key={project.id} project={project} />)
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="h-full min-h-[320px] animate-pulse rounded-2xl border border-[#D4755A]/10 bg-white/50 p-6 shadow-[0_8px_24px_rgba(212,117,90,0.08)] backdrop-blur-[20px]"
        />
      ))}
    </div>
  );
}

async function ProjectsPage() {
  const baseUrl = process.env.NEXT_PUBLIC_URL;
  // During build/prerender, NEXT_PUBLIC_URL may be undefined.
  // Use relative fetch so Next can resolve the internal route.
  const res = await fetch(baseUrl ? `${baseUrl}/api/projects` : `/api/projects`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) return <ProjectList projects={[]} />;
  const projects = (await res.json()) as Project[];
  return <ProjectList projects={projects} />;
}

export default function Projects() {
  return (
    <Suspense fallback={<ProjectsSkeleton />}>
      <ProjectsPage />
    </Suspense>
  );
}


