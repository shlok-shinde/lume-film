import type { CSSProperties, ReactNode } from "react";

// One piece of the camera's paperwork: a filled folder with an index tab, lying on the dark desk.
export type FolderColour = { folder: string; ink: string };

export const FOLDERS = {
  camera: { folder: "var(--color-paper)", ink: "var(--color-ink)" },
  focus: { folder: "var(--color-surface)", ink: "var(--color-ink)" },
  specs: { folder: "var(--color-biro)", ink: "var(--color-paper)" },
  kyoto: { folder: "var(--color-stone)", ink: "var(--color-ink)" },
  price: { folder: "var(--color-charcoal)", ink: "var(--color-paper)" },
  questions: { folder: "var(--color-paper)", ink: "var(--color-ink)" },
} satisfies Record<string, FolderColour>;

export function folderStyle(c: FolderColour, tab: number): CSSProperties {
  return { "--folder": c.folder, "--folder-ink": c.ink, "--tab-f": tab } as CSSProperties;
}

export default function Folder({
  id,
  tab,
  tabAt,
  colour,
  className = "",
  children,
}: {
  id: string;
  tab: string;
  tabAt: number;
  colour: FolderColour;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-frame className={`folder scroll-mt-16 ${className}`} style={folderStyle(colour, tabAt)}>
      <span className="folder__tab" aria-hidden="true">
        {tab}
      </span>
      {children}
    </section>
  );
}
