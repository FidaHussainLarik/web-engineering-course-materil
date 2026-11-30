export default function TestimonialCard({ quote, name, role }) {
  return (
    <article className="testimonial-card">
      <span className="quote-mark" aria-hidden="true">“</span>
      <blockquote>{quote}</blockquote>
      <footer>
        <strong>{name}</strong>
        {role && <span>{role}</span>}
      </footer>
    </article>
  )
}
