import type { Metadata } from "next";
import Link from "next/link";
import { Braces, Cpu, Network, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software projects, technical experiments, and workflow concepts by Fajar Raihan.",
};

const symbols = [Braces, Network, Cpu, Braces];

export default function ProjectsPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="container inner-hero">
        <p className="eyebrow">SELECTED WORK / 2024—PRESENT</p>
        <h1>Projects &<br /><em>experiments.</em></h1>
        <p>A collection of things I’ve built, explored, and learned from — from web applications to practical tools for technical workflows.</p>
      </section>
      <section className="container inner-project-list">
        {projects.map((project, index) => {
          const Symbol = symbols[index % symbols.length];
          return (
            <article className="project-detail-row" key={project.number}>
              <div className={`project-visual project-visual-${project.number}`}>
                <span className="project-number">{project.number} / PROJECT</span>
                <div className="visual-symbol"><Symbol /></div>
                <span className="visual-caption">{project.type}</span>
              </div>
              <div className="project-detail-copy">
                <div className="project-meta"><span>{project.type}</span><span>{project.note}</span></div>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
                <p className="contribution"><strong>My focus:</strong> {project.contribution}</p>
                <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                <Link className="text-link" href={`/projects/${project.slug}`}>View project details <ArrowUpRight size={14} /></Link>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
