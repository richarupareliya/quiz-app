function ProgressBar({ currentQuestion, totalQuestions }) {
  const percentage = Math.round((currentQuestion / totalQuestions) * 100)

  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label="Quiz progress"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={percentage}
    >
      <div className="progress-bar__header">
        <span>Progress</span>
        <span>{percentage}%</span>
      </div>
      <div className="progress-bar__track">
        <div
          className="progress-bar__fill"
          style={{ width: percentage + '%' }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
