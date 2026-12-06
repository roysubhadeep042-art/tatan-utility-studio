import { notFound } from "next/navigation";
import { CATEGORIES, TOOLS_CATALOG, type CategoryId } from "@/components/shell/catalog";
import CategoryLandingPageClient from "./CategoryLandingPageClient";

interface PageProps {
  params: {
    category: string;
  };
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.id,
  }));
}

export default function CategoryPage({ params }: PageProps) {
  const categoryId = params.category as CategoryId;
  const categoryMeta = CATEGORIES.find((c) => c.id === categoryId);
  if (!categoryMeta) {
    notFound();
  }

  return <CategoryLandingPageClient categoryId={categoryId} />;
}
