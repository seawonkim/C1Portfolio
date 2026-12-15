import Link from "next/link";
import { categories } from "@/data/categories";
import styles from "./CategoryNav.module.css";

// Header menu: 3D · Game · Branding · Illustration. "current" marks the category being viewed.
export default function CategoryNav({ current, className = "" }) {
  return (
    <nav className={`${styles.nav} ${className}`} aria-label="Work by category">
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/category/${c.slug}`}
          className={`${styles.link} ${c.slug === current ? styles.current : ""}`}
          style={{ "--dot": c.color }}
          aria-current={c.slug === current ? "page" : undefined}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
