export default function SectionCard({ title, children }) {
  return (
    <section className="card section-card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
