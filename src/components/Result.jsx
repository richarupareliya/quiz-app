import { getResultMessage, getScorePercentage } from '../utils/scoreUtils'

function Result({ score, bestScore, totalQuestions, onRestart }) {
  const wrongAnswers = totalQuestions - score
  const percentage = getScorePercentage(score, totalQuestions)
  const bestPercentage = getScorePercentage(bestScore, totalQuestions)
  const message = getResultMessage(percentage)

  return (
    <section className="result-card">
      <p className="result-eyebrow">Quiz complete</p>
      <h2>{message}</h2>
      <div className="score-ring" aria-label={'Final score ' + percentage + '%'}>
        <span>{percentage}%</span>
      </div>
      <div className="score-grid">
        <div className="score-stat">
          <span>Total</span>
          <strong>{totalQuestions}</strong>
        </div>
        <div className="score-stat">
          <span>Correct</span>
          <strong>{score}</strong>
        </div>
        <div className="score-stat">
          <span>Wrong</span>
          <strong>{wrongAnswers}</strong>
        </div>
        <div className="score-stat">
          <span>Best</span>
          <strong>{bestScore}</strong>
          <small>{bestPercentage}%</small>
        </div>
      </div>
      <button type="button" className="next-button" onClick={onRestart}>
        Restart Quiz
      </button>
    </section>
  )
}

export default Result
