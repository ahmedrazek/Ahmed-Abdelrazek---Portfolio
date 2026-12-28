import { ArrowUpRight } from "lucide-react";
import { Transition } from "../ui";
import { ProjectCover } from "./project-cover";
import type { WorkItem } from "./project-dialog";

export const CaseStudy = ({ item, flip }: { item: WorkItem; flip: boolean }) => {
  const { project, media } = item;
  return (
    <Transition>
      <article className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
        <div className={flip ? "lg:order-2" : ""}>
          <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
            <ProjectCover project={project} media={media} />
          </div>
        </div>
        <div>
          <p className="text-white/50 text-sm uppercase tracking-widest">
            {project.name} · {project.period}
          </p>
          <h3 className="mt-3 text-2xl md:text-4xl font-bold text-white leading-tight">
            {project.featured!.headline}
          </h3>
          <p className="mt-2 text-white/60">{project.role}</p>
          <p className="mt-4 text-white/80">{project.problem}</p>
          <ul className="mt-4 space-y-2 list-disc pl-5 text-white/70">
            {project.built.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {project.result && <p className="mt-4 font-semibold text-white">{project.result}</p>}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
            {project.stack.map((tech) => (
              <li key={tech} className="px-2.5 py-1 rounded-full border border-white/15 text-xs text-white/70">
                {tech}
              </li>
            ))}
          </ul>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-medium"
            >
              Visit {project.name} <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </article>
    </Transition>
  );
};
