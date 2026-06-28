import { Link } from 'react-router-dom'
import { SUBJECTS } from '../constants/subjects'
import { getCurrentUser } from '../services/userStorage'

function Home() {
  const user = getCurrentUser()

  return (
    <main className="home-page">
      <section className="home-hero">
        <div>
          <p className="auth-eyebrow">Quiz categories</p>
          <h1>Choose a subject and keep improving your score.</h1>
          <p className="auth-subtitle">
            Welcome{user?.name ? ', ' + user.name : ''}. Pick a category to
            begin a focused quiz session.
          </p>
        </div>
        <div className="home-actions">
          <Link className="auth-button home-link-button" to="/quiz/javascript">
            Start JavaScript
          </Link>
          <Link className="secondary-button home-link-button" to="/dashboard">
            View Scores
          </Link>
        </div>
      </section>

      <section className="subject-grid" aria-label="Quiz subjects">
        {SUBJECTS.map((subject) => (
          <Link
            className="subject-card subject-card-link"
            key={subject.slug}
            to={'/quiz/' + subject.slug}
          >
            <span>{subject.code}</span>
            <h2>{subject.name}</h2>
            <p>{subject.description}</p>
          </Link>
        ))}
      </section>
    </main>
  )
}

export default Home
