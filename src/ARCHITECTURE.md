# Multi-User Quiz Architecture

This structure prepares the quiz app for registration, login, logout, multiple subjects, and per-user scores stored in localStorage.

## Folders

- src/features/auth: registration, login, logout, and auth-specific UI.
- src/features/quiz: subject selection, quiz screens, quiz components, and quiz flow.
- src/features/results: user score summaries, best scores, and result history views.
- src/context: shared React context such as the current authenticated user and app-level state.
- src/services: localStorage access modules for users, sessions, subjects, and scores.
- src/hooks: reusable hooks for auth, storage, and quiz state.
- src/layouts: shared page shells such as authenticated and public layouts.
- src/routes: route definitions or view switching logic.
- src/utils: pure helper functions for calculations, validation, and formatting.
- src/constants: shared keys, route names, and static configuration.

## Data Model

localStorage will hold users, the active session, quiz subjects, and user-specific score history. Services will be the only layer that reads or writes localStorage directly. Components will call hooks or services instead of touching browser storage themselves.

## Flow

A user registers or logs in through the auth feature. The active user is stored in session state. After login, the user selects a quiz subject, takes the quiz, and their result is saved under their own user id. Logout clears only the active session, not stored users or score history.
