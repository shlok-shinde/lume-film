import type { ElementType } from "react";

// "Lume One" as seen in the finder: the name, and over its middle the rangefinder patch, where a
// second image of the name sits off to one side until the lens is focused. Static pages (no motion,
// reduced motion) show it focused: the second image lies exactly on the first.
export default function FinderTitle({
  as: Tag = "h1",
  id,
  className = "",
  hidden = false,
}: {
  as?: ElementType;
  id?: string;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <Tag id={id} className={`finder-title font-display ${className}`} aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Lume One"}>
      <span className="finder-title__main">Lume One</span>
      <span className="patch" aria-hidden="true">
        <span className="patch__frame" />
        <span className="patch__clip">
          <span className="patch__ghost" data-text="Lume One" />
        </span>
      </span>
    </Tag>
  );
}
