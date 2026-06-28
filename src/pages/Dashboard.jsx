import { Link, useNavigate } from 'react-router-dom'
import { SUBJECT_LABELS } from '../constants/subjects'
import { getUserScores } from '../services/scoreStorage'
import { clearCurrentUser, getCurrentUser } from '../services/userStorage'

function Dashboard() {
  const navigate = useNavigate()
  const currentUser = getCurrentUser()
  const scores = getUserScores(currentUser?.email)
  const scoreEntries = Object.entries(scores)
  const highestScore = scoreEntries.reduce(
    (highest, [, score]) => Math.max(highest, score),
    0,
  )

  function handleLogout() {
    clearCurrentUser()
    navigate('/login', { replace: true })
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-header">
        <div>
          <p className="auth-eyebrow">Dashboard</p>
          <h1>Welcome, {currentUser?.name}</h1>
          <p className="auth-subtitle">Track your quiz scores by subject.</p>
        </div>
        <button type="button" className="secondary-button" onClick={handleLogout}>
          Logout
        </button>
      </section>

      <section className="dashboard-stats" aria-label="Quiz summary">
        <article className="score-stat dashboard-stat">
          <span>Total quizzes attempted</span>
          <strong>{scoreEntries.length}</strong>
        </article>
        <article className="score-stat dashboard-stat">
          <span>Highest score</span>
          <strong>{highestScore}</strong>
        </article>
      </section>

      <section className="scores-panel">
        <div className="scores-panel__header">
          <h2>Scores by subject</h2>
          <Link className="auth-button home-link-button" to="/">
            Choose Quiz
          </Link>
        </div>

        {scoreEntries.length > 0 ? (
          <div className="subject-score-list">
            {scoreEntries.map(([subject, score]) => (
              <article className="subject-score-row" key={subject}>
                <span>{SUBJECT_LABELS[subject] || subject}</span>
                <strong>{score}</strong>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            No quiz scores yet. Start a quiz to see results here.
          </p>
        )}
      </section>
    </main>
  )
}

export default Dashboard
