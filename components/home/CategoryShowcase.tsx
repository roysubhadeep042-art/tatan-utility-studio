"use client";

import { CategoryIcon } from "@/components/shell/icons";
import {
  getCategoryById,
  getToolById,
  type CategoryMeta,
  type ShowcaseSection,
  type ToolDefinition,
} from "@/data/toolsRegistry";
import { FeaturedIllustration } from "./FeaturedIllustrations";
import { openShellSearch, openToolFromHome } from "./shellActions";

function SectionHeader({
  category,
  compact = false,
}: {
  category: CategoryMeta;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-[5px] border border-[var(--edge-strong)] bg-[var(--cat)] px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-[#111]">
            {category.number}
          </span>
          <span className="text-[12px] font-semibold text-[var(--ink-2)]">
            {category.label}
          </span>
        </div>
        <h2
          className={[
            "display mt-2 text-[var(--ink)]",
            compact ? "text-[30px] sm:text-[36px]" : "text-[34px] sm:text-[42px]",
          ].join(" ")}
        >
          {category.heading}
        </h2>
        <p className="mt-1.5 max-w-[46ch] text-[14px] text-[var(--ink-2)]">
          {category.description}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="display text-[28px] tabular-nums text-[var(--ink)] sm:text-[32px]">
            {category.count}
          </div>
          <div className="text-[11px] font-medium text-[var(--ink-3)]">tools</div>
        </div>
        <button
          type="button"
          onClick={() => openShellSearch(category.id)}
          aria-label={`Browse all ${category.label} tools`}
          className="card press flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--ink)]"
        >
          →
        </button>
      </div>
    </div>
  );
}

function FeaturedCard({
  tool,
  category,
  tall = false,
}: {
  tool: ToolDefinition;
  category: CategoryMeta;
  tall?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => openToolFromHome(tool)}
      className={[
        "card press flex cursor-pointer flex-col overflow-hidden p-4 text-left",
        tall ? "h-full" : "",
      ].join(" ")}
    >
      <div className="mb-3 flex items-center justify-between text-[11.5px] font-medium text-[var(--ink-3)]">
        <span>{category.label}</span>
        <span>Featured</span>
      </div>

      <div
        className={[
          "stripes flex w-full items-center justify-center rounded-[var(--r)] border border-[var(--line-soft)] bg-[var(--cat-tint)]",
          tall ? "min-h-[210px] flex-1" : "h-[140px]",
        ].join(" ")}
      >
        <FeaturedIllustration kind={tool.illustration} />
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
              <CategoryIcon id={tool.category} className="h-4 w-4" />
            </span>
            <h3 className="font-display text-[17px] font-extrabold tracking-tight text-[var(--ink)]">
              {tool.name}
            </h3>
          </div>
          <p className="mt-2 text-[13px] leading-[1.45] text-[var(--ink-2)]">
            {tool.description}
          </p>
        </div>

        <div className="mt-4 flex justify-end">
          <span className="text-[12.5px] font-bold text-[var(--ink)]">Open →</span>
        </div>
      </div>
    </button>
  );
}

function CompactToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <button
      type="button"
      onClick={() => openToolFromHome(tool)}
      className="card press flex cursor-pointer items-start gap-3 p-3.5 text-left"
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
        <CategoryIcon id={tool.category} className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate font-display text-[13.5px] font-extrabold text-[var(--ink)]">
            {tool.name}
          </span>
          {tool.tag && (
            <span className="shrink-0 rounded-[4px] border border-[var(--edge)] bg-[var(--surface-2)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ink-3)]">
              {tool.tag}
            </span>
          )}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-[12px] leading-[1.4] text-[var(--ink-3)]">
          {tool.description}
        </span>
      </span>
    </button>
  );
}

export function CategoryShowcase({ section }: { section: ShowcaseSection }) {
  const category = getCategoryById(section.categoryId);
  const featured = section.featuredIds
    .map(getToolById)
    .filter((t): t is ToolDefinition => Boolean(t));
  const secondary = section.secondaryIds
    .map(getToolById)
    .filter((t): t is ToolDefinition => Boolean(t));

  if (section.variant === "banner-accent") {
    return (
      <section
        id={`cat-${category.id}`}
        data-cat={category.dataCat}
        className="scroll-mt-6"
      >
        <div className="card card-accent p-5 sm:p-8">
          <SectionHeader category={category} />

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {featured.map((tool) => (
              <FeaturedCard key={tool.id} tool={tool} category={category} />
            ))}
          </div>
        </div>

        {secondary.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {secondary.map((tool) => (
              <CompactToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </section>
    );
  }

  if (section.variant === "featured-2-list") {
    return (
      <section
        id={`cat-${category.id}`}
        data-cat={category.dataCat}
        className="scroll-mt-6"
      >
        <SectionHeader category={category} />

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {featured.slice(0, 2).map((tool) => (
            <FeaturedCard key={tool.id} tool={tool} category={category} />
          ))}

          <div className="card flex flex-col justify-between p-4">
            <div>
              <div className="mb-2 text-[12px] font-semibold text-[var(--ink-3)]">
                Also in {category.label}
              </div>
              <div className="divide-y divide-[var(--line-soft)]">
                {secondary.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => openToolFromHome(tool)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-2.5 py-2.5 text-left transition-colors hover:bg-[var(--hover)]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
                        <CategoryIcon id={tool.category} className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-bold text-[var(--ink)]">
                          {tool.name}
                        </span>
                        <span className="block truncate text-[11.5px] text-[var(--ink-3)]">
                          {tool.description}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 text-[13px] text-[var(--ink-3)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink)]">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => openShellSearch(category.id)}
              className="mt-3 flex cursor-pointer items-center gap-1 pt-2 text-[12.5px] font-bold text-[var(--ink)] hover:underline"
            >
              All {category.count} →
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (section.variant === "split-grid") {
    const heroTool = featured[0];
    return (
      <section
        id={`cat-${category.id}`}
        data-cat={category.dataCat}
        className="scroll-mt-6"
      >
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <SectionHeader category={category} compact />
            {heroTool && (
              <FeaturedCard tool={heroTool} category={category} />
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-8">
            {secondary.slice(0, 14).map((tool) => (
              <CompactToolCard key={tool.id} tool={tool} />
            ))}
            <button
              type="button"
              onClick={() => openShellSearch(category.id)}
              className="card press stripes flex min-h-[84px] cursor-pointer items-center justify-between gap-2 bg-[var(--cat-tint)] p-4 text-left"
            >
              <span className="font-display text-[13.5px] font-extrabold text-[var(--ink)]">
                All {category.count} {category.label} tools
              </span>
              <span className="text-[15px] font-bold text-[var(--ink)]">→</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Default: "featured-3"
  if (category.id === "images" && featured.length >= 3 && secondary.length >= 2) {
    return (
      <section
        id={`cat-${category.id}`}
        data-cat={category.dataCat}
        className="scroll-mt-6"
      >
        <SectionHeader category={category} />

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <FeaturedCard tool={featured[0]} category={category} tall />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <FeaturedCard tool={featured[1]} category={category} />
            <FeaturedCard tool={featured[2]} category={category} />
            {secondary.slice(0, 2).map((tool) => (
              <CompactToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={`cat-${category.id}`}
      data-cat={category.dataCat}
      className="scroll-mt-6"
    >
      <SectionHeader category={category} />

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {featured.map((tool) => (
          <FeaturedCard key={tool.id} tool={tool} category={category} />
        ))}
      </div>
    </section>
  );
}
