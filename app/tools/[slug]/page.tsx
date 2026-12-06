import { notFound } from "next/navigation";
import { TOOLS_CATALOG } from "@/components/shell/catalog";
import { ToolWorkspace } from "@/components/workspace/ToolWorkspace";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return TOOLS_CATALOG.map((tool) => ({
    slug: tool.id,
  }));
}

export default function ToolDetailPage({ params }: PageProps) {
  const tool = TOOLS_CATALOG.find((t) => t.id === params.slug);
  if (!tool) {
    notFound();
  }

  return <ToolWorkspace tool={tool} />;
}
