export default function Section({ id, step, title, children }) {
  return (
    <section className="section" id={id}>
      <div className="card">
        {step && <span className="badge">{step}</span>}
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}
