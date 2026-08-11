import { useState } from 'react'

export default function UserLogin({ navigate, onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    setError('')
    // Simulate login - replace with real API call
    setTimeout(() => {
      onLogin({ name: form.name || form.email.split('@')[0], email: form.email })
      setLoading(false)
    }, 1000)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0fdf4 100%)',
      fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, background: 'linear-gradient(135deg, #0f172a, #1e3a5f)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '60px', color: 'white',
        display: window.innerWidth < 768 ? 'none' : 'flex'
      }}>
        <div style={{ fontSize: '40px', marginBottom: '20px' }}>🏥</div>
        <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
          Your Health,<br />Our Priority
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px', lineHeight: '1.7', maxWidth: '320px' }}>
          Get AI-powered symptom analysis and find the right doctor — all in one place.
        </p>
        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {['AI Symptom Analysis', 'Diagnostic Roadmap', 'Real-time Doctor Availability'].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #38bdf8, #10b981)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', flexShrink: 0
              }}>✓</div>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - Form */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: '40px'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <button onClick={() => navigate('landing')} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#64748b', fontSize: '14px', marginBottom: '32px',
            display: 'flex', alignItems: 'center', gap: '6px', padding: 0
          }}>
            ← Back to home
          </button>

          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>
            {isRegister ? 'Sign up as a patient' : 'Sign in to your patient account'}
          </p>

          {isRegister && (
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Full Name</label>
              <input
                type="text" placeholder="Your full name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
              />
            </div>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Email</label>
            <input
              type="email" placeholder="your@email.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Password</label>
            <input
              type="password" placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              style={inputStyle}
            />
          </div>

          {error && (
            <div style={{
              padding: '12px 16px', background: '#fef2f2', border: '1px solid #fecaca',
              borderRadius: '10px', color: '#dc2626', fontSize: '13px', marginBottom: '16px'
            }}>{error}</div>
          )}

          <button onClick={handleSubmit} disabled={loading} style={{
            width: '100%', padding: '14px', borderRadius: '12px',
            background: loading ? '#93c5fd' : 'linear-gradient(135deg, #0ea5e9, #10b981)',
            color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '15px', fontWeight: '700',
            boxShadow: '0 4px 15px rgba(14,165,233,0.3)'
          }}>
            {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>

          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#64748b' }}>
            {isRegister ? 'Already have an account? ' : "Don't have an account? "}
            <span onClick={() => setIsRegister(!isRegister)} style={{
              color: '#0ea5e9', fontWeight: '600', cursor: 'pointer'
            }}>
              {isRegister ? 'Sign In' : 'Sign Up'}
            </span>
          </p>

          <div style={{
            textAlign: 'center', marginTop: '20px', paddingTop: '20px',
            borderTop: '1px solid #e2e8f0'
          }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>Are you a doctor? </span>
            <span onClick={() => navigate('doctor-login')} style={{
              fontSize: '13px', color: '#0ea5e9', fontWeight: '600', cursor: 'pointer'
            }}>Doctor Login →</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: '10px',
  border: '1.5px solid #e2e8f0', fontSize: '14px', color: '#0f172a',
  outline: 'none', background: 'white', boxSizing: 'border-box',
  transition: 'border-color 0.2s'
}
