const USERS_STORAGE_KEY = 'quizUsers'
const CURRENT_USER_STORAGE_KEY = 'quizCurrentUser'

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function isValidCurrentUser(user) {
  return Boolean(user?.id && user?.name && user?.email)
}

export function getUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY))

    return Array.isArray(users) ? users : []
  } catch {
    return []
  }
}

export function findUserByEmail(email) {
  const normalizedEmail = normalizeEmail(email)

  return getUsers().find((user) => user.email === normalizedEmail)
}

export function saveUser(user) {
  const normalizedUser = {
    ...user,
    email: normalizeEmail(user.email),
  }
  const users = getUsers()

  if (users.some((existingUser) => existingUser.email === normalizedUser.email)) {
    return false
  }

  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, normalizedUser]))
    return true
  } catch {
    return false
  }
}

export function saveCurrentUser(user) {
  const currentUser = {
    id: user.id,
    name: user.name,
    email: normalizeEmail(user.email),
  }

  try {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(currentUser))
    return true
  } catch {
    return false
  }
}

export function getCurrentUser() {
  try {
    const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_STORAGE_KEY))

    return isValidCurrentUser(currentUser) ? currentUser : null
  } catch {
    return null
  }
}

export function clearCurrentUser() {
  try {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY)
  } catch {
    // Logging out should be a no-op if storage is unavailable.
  }
}
