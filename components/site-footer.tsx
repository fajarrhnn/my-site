import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>
            Let’s make something
            <br />
            <span>useful together.</span>
          </h2>
          <a className="footer-email" href={`mailto:${profile.email}`}>
            {profile.email} <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-links">
          <Link href="/projects">Projects</Link>
          <Link href="/articles">Writing</Link>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={17} /> LinkedIn
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Fajar Raihan</span>
        <span>Designed with clarity and purpose.</span>
      </div>
    </footer>
  );
}
