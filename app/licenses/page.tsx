import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/info/InfoPageShell";

export const metadata: Metadata = {
  title: "Open-Source Licenses — Tatan Utility Studio",
  description:
    "MIT License for Tatan Utility Studio and dependency attributions read from package.json and installed packages.",
};

interface RootPackageJson {
  name?: string;
  version?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

interface PackageAttribution {
  name: string;
  versionSpec: string;
  group: "runtime" | "development";
  license: string;
  description: string;
  homepage?: string;
}

async function readInstalledPackageMeta(
  pkgName: string,
  versionSpec: string,
  group: "runtime" | "development",
): Promise<PackageAttribution> {
  try {
    const pkgJsonPath = path.join(process.cwd(), "node_modules", pkgName, "package.json");
    const raw = await fs.readFile(pkgJsonPath, "utf8");
    const parsed = JSON.parse(raw) as {
      license?: string | { type?: string };
      description?: string;
      homepage?: string;
    };
    const license =
      typeof parsed.license === "string"
        ? parsed.license
        : parsed.license?.type ?? "See package repository";

    return {
      name: pkgName,
      versionSpec,
      group,
      license,
      description: parsed.description ?? "",
      homepage: parsed.homepage,
    };
  } catch {
    return {
      name: pkgName,
      versionSpec,
      group,
      license: "See package repository",
      description: "",
    };
  }
}

async function loadLicenseAttributions() {
  "use cache";

  const rootDir = process.cwd();
  const [licenseText, packageRaw] = await Promise.all([
    fs.readFile(path.join(rootDir, "LICENSE"), "utf8"),
    fs.readFile(path.join(rootDir, "package.json"), "utf8"),
  ]);

  const pkg = JSON.parse(packageRaw) as RootPackageJson;
  const runtimeEntries = Object.entries(pkg.dependencies ?? {});
  const devEntries = Object.entries(pkg.devDependencies ?? {});

  const [runtimeAttributions, devAttributions] = await Promise.all([
    Promise.all(
      runtimeEntries.map(([name, spec]) => readInstalledPackageMeta(name, spec, "runtime")),
    ),
    Promise.all(
      devEntries.map(([name, spec]) => readInstalledPackageMeta(name, spec, "development")),
    ),
  ]);

  return {
    licenseText,
    pkg,
    runtimeAttributions,
    devAttributions,
  };
}

export default async function LicensesPage() {
  const { licenseText, pkg, runtimeAttributions, devAttributions } =
    await loadLicenseAttributions();

  return (
    <InfoPageShell
      activePath="/licenses"
      eyebrow="Open-Source Licenses"
      title="Project license & open-source attributions."
      subtitle={`Generated directly from the root LICENSE and package.json manifest for ${pkg.name ?? "tatan-utility-studio"} (v${pkg.version ?? "0.1.0"}).`}
    >
      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
            Tatan Utility Studio License
          </h2>
          <span className="rounded-full border border-[var(--edge)] bg-[var(--paper)] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-[var(--ink-2)]">
            MIT License
          </span>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] p-4 font-mono text-[12.5px] leading-relaxed text-[var(--ink-2)] whitespace-pre-wrap">
          {licenseText.trim()}
        </pre>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
            Runtime Dependencies ({runtimeAttributions.length})
          </h2>
          <span className="text-[12.5px] font-medium text-[var(--ink-3)]">
            From <code className="font-mono text-[12px]">package.json</code> →{" "}
            <code className="font-mono text-[12px]">dependencies</code>
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {runtimeAttributions.map((dep) => (
            <div
              key={dep.name}
              className="flex flex-col justify-between rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[13.5px] font-bold text-[var(--ink)]">
                    {dep.name}
                  </span>
                  <span className="shrink-0 rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink-2)]">
                    {dep.license}
                  </span>
                </div>
                {dep.description && (
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--ink-2)]">
                    {dep.description}
                  </p>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 text-[11.5px] text-[var(--ink-3)]">
                <span className="font-mono">spec: {dep.versionSpec}</span>
                {dep.homepage && (
                  <a
                    href={dep.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--accent)] hover:underline"
                  >
                    Docs →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
            Build &amp; Development Tooling ({devAttributions.length})
          </h2>
          <span className="text-[12.5px] font-medium text-[var(--ink-3)]">
            From <code className="font-mono text-[12px]">package.json</code> →{" "}
            <code className="font-mono text-[12px]">devDependencies</code>
          </span>
        </div>

        <div className="mt-4 overflow-hidden rounded-[var(--r)] border border-[var(--edge)]">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead className="bg-[var(--paper)] text-[11.5px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
              <tr>
                <th className="px-4 py-2.5">Package</th>
                <th className="px-4 py-2.5">Version Spec</th>
                <th className="px-4 py-2.5">License</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line-soft)] bg-[var(--surface)]">
              {devAttributions.map((dep) => (
                <tr key={dep.name}>
                  <td className="px-4 py-2.5 font-mono text-[12.5px] font-semibold text-[var(--ink)]">
                    {dep.name}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[12px] text-[var(--ink-3)]">
                    {dep.versionSpec}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[12px] text-[var(--ink-2)]">
                    {dep.license}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </InfoPageShell>
  );
}
