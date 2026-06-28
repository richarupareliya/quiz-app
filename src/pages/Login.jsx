import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthCard from '../components/forms/AuthCard'
import FormField from '../components/forms/FormField'
import { findUserByEmail, saveCurrentUser } from '../services/userStorage'

const initialFormValues = {
  email: '',
  password: '',
}

function validateLoginForm(values) {
  const errors = {}
  const email = values.email.trim().toLowerCase()

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  }

  return errors
}

function Login() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const redirectPath = location.state?.from?.pathname || '/'

  function handleChange(event) {
    const { name, value } = event.target

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }))
    setFormError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateLoginForm(formValues)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setFormError('')
      return
    }

    const user = findUserByEmail(formValues.email)

    if (!user || user.password !== formValues.password) {
      setFormError('Invalid email or password.')
      return
    }

    if (!saveCurrentUser(user)) {
      setFormError('Login could not be saved. Please try again.')
      return
    }

    navigate(redirectPath, { replace: true })
  }

  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Login"
      subtitle="Sign in to continue your quiz progress."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link> to start
          tracking your scores.
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Email"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formValues.email}
          error={errors.email}
          onChange={handleChange}
        />
        <FormField
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formValues.password}
          error={errors.password}
          onChange={handleChange}
        />
        {formError && <p className="form-error auth-form-error">{formError}</p>}
        <button type="submit" className="auth-button">
          Login
        </button>
      </form>
    </AuthCard>
  )
}

export default Login
