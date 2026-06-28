import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/forms/AuthCard'
import FormField from '../components/forms/FormField'
import { findUserByEmail, saveUser } from '../services/userStorage'

const initialFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function createUserId() {
  return crypto.randomUUID?.() || String(Date.now())
}

function validateRegisterForm(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim().toLowerCase()

  if (!name) {
    errors.name = 'Name is required.'
  }

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  } else if (findUserByEmail(email)) {
    errors.email = 'An account with this email already exists.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

function Register() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const navigate = useNavigate()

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

    const validationErrors = validateRegisterForm(formValues)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setFormError('')
      return
    }

    const didSaveUser = saveUser({
      id: createUserId(),
      name: formValues.name.trim(),
      email: formValues.email.trim().toLowerCase(),
      password: formValues.password,
      createdAt: new Date().toISOString(),
    })

    if (!didSaveUser) {
      setFormError('Registration could not be saved. Please try again.')
      return
    }

    navigate('/login', { replace: true })
  }

  return (
    <AuthCard
      eyebrow="Create profile"
      title="Register"
      subtitle="Set up your account to save personal quiz scores."
      footer={
        <>
          Already registered? <Link to="/login">Login</Link> to continue your
          learning streak.
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Full name"
          name="name"
          placeholder="Enter your name"
          value={formValues.name}
          error={errors.name}
          onChange={handleChange}
        />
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
          placeholder="Create a password"
          value={formValues.password}
          error={errors.password}
          onChange={handleChange}
        />
        <FormField
          label="Confirm password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formValues.confirmPassword}
          error={errors.confirmPassword}
          onChange={handleChange}
        />
        {formError && <p className="form-error auth-form-error">{formError}</p>}
        <button type="submit" className="auth-button">
          Register
        </button>
      </form>
    </AuthCard>
  )
}

export default Register
