export function SectionHeading({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div id={id} tabIndex={-1}>
      <p className="eyebrow" lang="en">{label}</p>
      <h2 id={`${id}-title`}>{title}</h2>
    </div>
  );
}

