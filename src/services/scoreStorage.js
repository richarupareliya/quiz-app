const QUIZ_RESULTS_STORAGE_KEY = 'quizResults'

function normalizeEmail(email) {
  return email?.trim().toLowerCase()
}

function saveQuizResults(results) {
  try {
    localStorage.setItem(QUIZ_RESULTS_STORAGE_KEY, JSON.stringify(results))
    return true
  } catch {
    return false
  }
}

export function getQuizResults() {
  try {
    const results = JSON.parse(localStorage.getItem(QUIZ_RESULTS_STORAGE_KEY))

    return Array.isArray(results) ? results : []
  } catch {
    return []
  }
}

export function getUserScores(email) {
  const normalizedEmail = normalizeEmail(email)

  if (!normalizedEmail) {
    return {}
  }

  return (
    getQuizResults().find((result) => result.email === normalizedEmail)?.scores || {}
  )
}

export function getUserSubjectScore(email, subject) {
  return getUserScores(email)[subject] || 0
}

export function saveUserSubjectScore(email, subject, score) {
  const normalizedEmail = normalizeEmail(email)

  if (!normalizedEmail) {
    return 0
  }

  const results = getQuizResults()
  const existingResult = results.find((result) => result.email === normalizedEmail)

  if (!existingResult) {
    const nextResults = [
      ...results,
      {
        email: normalizedEmail,
        scores: {
          [subject]: score,
        },
      },
    ]

    return saveQuizResults(nextResults) ? score : 0
  }

  const currentSubjectScore = existingResult.scores?.[subject] || 0

  if (score <= currentSubjectScore) {
    return currentSubjectScore
  }

  const updatedResults = results.map((result) => {
    if (result.email !== normalizedEmail) {
      return result
    }

    return {
      ...result,
      scores: {
        ...result.scores,
        [subject]: score,
      },
    }
  })

  return saveQuizResults(updatedResults) ? score : currentSubjectScore
}
