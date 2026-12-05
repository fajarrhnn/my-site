import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { articles } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes and technical writing by Fajar Raihan.",
};

export default function ArticlesPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="container inner-hero">
        <p className="eyebrow">NOTES / IDEAS / LEARNING</p>
        <h1>Writing &<br /><em>field notes.</em></h1>
        <p>Short technical notes and lessons gathered while building, experimenting, and learning new tools.</p>
      </section>
      <section className="container article-list">
        {articles.map((article) => (
          <Link className="article-row article-row-page article-row-link" href={`/articles/${article.slug}`} key={article.slug}>
            <div className="article-icon"><BookOpen size={22} /></div>
            <div>
              <span className="article-date">{article.date} · {article.category}</span>
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              <span className="article-status">{article.status}</span>
            </div>
            <span className="article-arrow"><ArrowUpRight size={20} /></span>
          </Link>
        ))}
        <p className="content-note">More articles will be added as the writing archive grows.</p>
      </section>
    </main>
  );
}
