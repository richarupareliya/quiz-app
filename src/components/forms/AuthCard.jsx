function AuthCard({ eyebrow, title, subtitle, children, footer }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="auth-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        {children}
        {footer && <p className="auth-footer">{footer}</p>}
      </section>
    </main>
  )
}

export default AuthCard
