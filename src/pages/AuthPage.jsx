import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiMail, FiLock, FiArrowRight, FiLogIn, FiUserPlus } from 'react-icons/fi'

export default function AuthPage() {
  const { signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const toggleMode = () => {
    setMode((prev) => (prev === 'login' ? 'signup' : 'login'))
    setError('')
    setMessage('')
  }

  const handleEmailAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    try {
      if (mode === 'login') {
        const { error: signInError } = await signInWithEmail(email, password)
        if (signInError) throw signInError
        navigate('/')
      } else {
        const { error: signUpError } = await signUpWithEmail(email, password)
        if (signUpError) throw signUpError
        setMessage('Check your email to confirm your account, then log in.')
      }
    } catch (err) {
      setError(err?.message ?? 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setLoading(true)
    setError('')
    try {
      const { error: googleError } = await signInWithGoogle()
      if (googleError) throw googleError
    } catch (err) {
      setError(err?.message ?? 'Google sign-in failed.')
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <h1 className="title">Taskly</h1>
        <p className="subtitle">Sign in to manage your tasks</p>

        <form className="form" onSubmit={handleEmailAuth}>
          <label className="input-label">
            <span>Email</span>
            <div className="input-with-icon">
              <FiMail />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </label>

          <label className="input-label">
            <span>Password</span>
            <div className="input-with-icon">
              <FiLock />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </div>
          </label>

          {error && <p className="error-text">{error}</p>}
          {message && <p className="success-text">{message}</p>}

          <button className="btn primary" type="submit" disabled={loading}>
            {mode === 'login' ? (
              <>
                <FiLogIn />
                {loading ? 'Signing in...' : 'Sign in with email'}
              </>
            ) : (
              <>
                <FiUserPlus />
                {loading ? 'Creating account...' : 'Sign up with email'}
              </>
            )}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="btn secondary" onClick={handleGoogle} disabled={loading}>
          <FiArrowRight />
          Continue with Google
        </button>

        <button className="link-btn" type="button" onClick={toggleMode}>
          {mode === 'login'
            ? "Don't have an account? Create one"
            : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  )
}


