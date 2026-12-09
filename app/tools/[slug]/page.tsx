import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolWorkspace } from "@/components/workspace/ToolWorkspace";
import { ToolSeoContent } from "@/components/workspace/ToolSeoContent";
import { ALL_TOOL_SLUGS, getToolBySlug } from "@/data/toolsRegistry";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return ALL_TOOL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return {
      title: "Tool Not Found · Tatan",
    };
  }
  return {
    title: `${tool.name} · Tatan`,
    description: tool.description,
  };
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  return (
    <>
      <ToolWorkspace
        tool={{
          id: tool.id,
          name: tool.name,
          category: tool.category,
          description: tool.description,
          badge: tool.featured ? "Featured" : tool.tag,
        }}
      />
      <ToolSeoContent tool={tool} />
    </>
  );
}
