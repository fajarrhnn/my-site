import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.description };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <main id="main-content" className="inner-page">
      <article className="container article-detail">
        <Link className="back-link" href="/articles"><ArrowLeft size={15} /> All articles</Link>
        <p className="eyebrow">{article.category.toUpperCase()} / FIELD NOTES</p>
        <h1>{article.title}</h1>
        <p className="article-detail-meta">{article.date} · {article.category}</p>
        <p className="article-detail-intro">{article.description}</p>
        <div className="article-placeholder">
          <p className="eyebrow">ARTICLE CONTENT</p>
          <h2>Content is being prepared.</h2>
          <p>This entry is listed in the portfolio, but the full article body has not been added yet. Add the actual tutorial here before publishing it as a complete article.</p>
        </div>
        <Link className="text-link" href="/articles"><ArrowLeft size={15} /> Back to all articles</Link>
      </article>
    </main>
  );
}
