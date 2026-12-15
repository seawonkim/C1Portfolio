import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { getWork } from "@/data/work";
import { site } from "@/data/projects";
import CategoryNav from "@/components/CategoryNav";
import styles from "./category.module.css";

// Only the categories listed in data/categories.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `${category.label} — ${site.name}`,
    description: category.blurb,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const projects = category.projects.map(getWork).filter(Boolean);

  return (
    <div className={styles.page} style={{ "--cat": category.color }}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.home}>
          {site.name}
        </Link>
        <CategoryNav current={category.slug} className={styles.menu} />
        <Link href="/" className={styles.back}>
          ← Back to the web
        </Link>
      </header>

      <main className={styles.main}>
        <div className={styles.head}>
          <h1 className={styles.title}>{category.label}</h1>
          <p className={styles.blurb}>{category.blurb}</p>
        </div>

        <ul className={styles.grid}>
          {projects.map((project, i) => (
            <li key={project.slug} style={{ "--project": project.color, "--tilt": `${i % 2 ? 1 : -1}deg` }}>
              <Link href={`/work/${project.slug}`} className={styles.card}>
                <span className={styles.media}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.hero.src} alt="" loading={i < 2 ? "eager" : "lazy"} />
                </span>
                <span className={styles.text}>
                  <span className={styles.cardTitle}>{project.title}</span>
                  <span className={styles.subtitle}>{project.subtitle}</span>
                  <span className={styles.cta}>
                    View project <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
