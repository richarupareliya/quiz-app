export function getScorePercentage(score, totalQuestions) {
  if (!totalQuestions) {
    return 0
  }

  return Math.round((score / totalQuestions) * 100)
}

export function getResultMessage(percentage) {
  if (percentage >= 90) {
    return 'Excellent'
  }

  if (percentage >= 70) {
    return 'Good Job'
  }

  return 'Needs Improvement'
}
