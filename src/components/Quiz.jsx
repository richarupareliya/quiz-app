import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import cssQuestions from '../data/cssQuestions'
import htmlQuestions from '../data/htmlQuestions'
import javascriptQuestions from '../data/javascriptQuestions'
import nodeQuestions from '../data/nodeQuestions'
import reactQuestions from '../data/reactQuestions'
import {
  getUserSubjectScore,
  saveUserSubjectScore,
} from '../services/scoreStorage'
import { getCurrentUser } from '../services/userStorage'
import ProgressBar from './ProgressBar'
import Question from './Question'
import Result from './Result'

const subjectQuestions = {
  html: htmlQuestions,
  css: cssQuestions,
  javascript: javascriptQuestions,
  react: reactQuestions,
  node: nodeQuestions,
}

function getSubjectTitle(subject) {
  if (subject === 'node') {
    return 'Node.js'
  }

  if (subject === 'javascript') {
    return 'JavaScript'
  }

  return subject.toUpperCase()
}

function Quiz() {
  const { subject = 'javascript' } = useParams()
  const currentUser = getCurrentUser()
  const questions = subjectQuestions[subject]
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState('')
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [bestScore, setBestScore] = useState(() =>
    getUserSubjectScore(currentUser?.email, subject),
  )

  if (!questions) {
    return (
      <main className="quiz-card">
        <p className="auth-eyebrow">Subject not found</p>
        <h1>Choose a valid quiz subject.</h1>
        <Link className="auth-button home-link-button" to="/">
          Back to categories
        </Link>
      </main>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const questionNumber = currentQuestionIndex + 1
  const subjectTitle = getSubjectTitle(subject)

  function handleOptionClick(option) {
    setSelectedOption(option)
  }

  function handleNextClick() {
    const isCorrect = selectedOption === currentQuestion.correctAnswer
    const nextScore = isCorrect ? score + 1 : score

    setScore(nextScore)

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedOption('')
      return
    }

    if (currentUser?.email) {
      const savedBestScore = saveUserSubjectScore(
        currentUser.email,
        subject,
        nextScore,
      )
      setBestScore(savedBestScore)
    }

    setShowResult(true)
  }

  function handleRestartQuiz() {
    setScore(0)
    setCurrentQuestionIndex(0)
    setSelectedOption('')
    setShowResult(false)
  }

  if (showResult) {
    return (
      <Result
        score={score}
        bestScore={bestScore}
        totalQuestions={questions.length}
        onRestart={handleRestartQuiz}
      />
    )
  }

  return (
    <main className="quiz-card">
      <ProgressBar
        currentQuestion={questionNumber}
        totalQuestions={questions.length}
      />

      <div className="quiz-meta">
        <span>{subjectTitle} Quiz</span>
        <span>Question {questionNumber} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <Question
        question={currentQuestion}
        selectedOption={selectedOption}
        onSelectOption={handleOptionClick}
      />

      <button
        type="button"
        className="next-button"
        disabled={!selectedOption}
        onClick={handleNextClick}
      >
        Next
      </button>
    </main>
  )
}

export default Quiz
