import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/data/toolsRegistry";
import CategoryLandingPageClient from "./CategoryLandingPageClient";

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryMeta = getCategoryBySlug(category);
  if (!categoryMeta) {
    return {
      title: "Category Not Found · Tatan",
    };
  }
  return {
    title: `${categoryMeta.heading} · Tatan`,
    description: categoryMeta.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryMeta = getCategoryBySlug(category);
  if (!categoryMeta) {
    notFound();
  }

  return <CategoryLandingPageClient categoryId={categoryMeta.id} />;
}
