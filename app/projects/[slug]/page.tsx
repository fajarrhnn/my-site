import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main id="main-content" className="inner-page">
      <section className="container inner-hero detail-hero">
        <Link className="back-link" href="/projects">
          <ArrowLeft size={15} /> All projects
        </Link>
        <p className="eyebrow">
          {project.number} / {project.type.toUpperCase()}
        </p>
        <h1>
          {project.name}
          <span className="blue-period">.</span>
        </h1>
        <p>{project.description}</p>
      </section>
      <section className="container project-detail-content">
        <div className={`project-visual project-visual-${project.number}`}>
          <span className="project-number">{project.number} / PROJECT</span>
          <div className="visual-symbol">
            <span>{project.number}</span>
          </div>
          <span className="visual-caption">{project.note}</span>
        </div>
        <div className="detail-copy-grid">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h2>What it is</h2>
            <p>{project.description}</p>
          </div>
          <div>
            <p className="eyebrow">MY CONTRIBUTION</p>
            <h2>My focus</h2>
            <p>{project.contribution}</p>
          </div>
        </div>
        <div className="detail-stack">
          <p className="eyebrow">TECHNOLOGIES & TOOLS</p>
          <div className="tag-list">
            {project.stack.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
