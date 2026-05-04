export default function NotePage({ title, children, summary }) {
  return (
    <article className="page">
      <header className="page-header card">
        <p className="eyebrow">Subtopic</p>
        <h2>{title}</h2>
      </header>

      <div className="page-sections">{children}</div>

      <section className="card summary-box">
        <h3>Summary</h3>
        {summary}
      </section>
    </article>
  );
}
