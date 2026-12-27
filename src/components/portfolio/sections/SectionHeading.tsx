export default function SectionHeading({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description: string }) {
  return (
    <div className="section-heading" data-motion-heading>
      <div className="section-kicker"><span>{index}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
