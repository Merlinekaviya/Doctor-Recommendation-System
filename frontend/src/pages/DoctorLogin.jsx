import { useState } from 'react'

const DEMO_DOCTORS = [
  { id: 1, name: 'Dr. Priya Sharma', specialty: 'General Physician', email: 'priya@demo.com', available: true, patients: 12, rating: 4.8 },
  { id: 2, name: 'Dr. Rajesh Kumar', specialty: 'ENT Specialist', email: 'rajesh@demo.com', available: false, patients: 8, rating: 4.5 },
  { id: 3, name: 'Dr. Meena Iyer', specialty: 'Cardiologist', email: 'meena@demo.com', available: true, patients: 15, rating: 4.9 },
]

export default function DoctorLogin({ navigate, onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    setError('')
    setTimeout(() => {
      const doctor = DEMO_DOCTORS.find(d => d.email === form.email)
        || { ...DEMO_DOCTORS[0], email: form.email, name: 'Dr. ' + form.email.split('@')[0] }
      onLogin(doctor)
      setLoading(false)
    }, 1000)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(135deg, #fdf4ff 0%, #ede9fe 50%, #f0f9ff 100%)',
      fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, background: 'linear-gradient(135deg, #1e1b4b, #312e81)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '60px', color: 'white'
      }}>
        <div style={{ fontSize: '40px', marginBottom: '20px' }}>👨‍⚕️</div>
        <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
          Doctor<br />Portal
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px', lineHeight: '1.7', maxWidth: '320px' }}>
          Manage your availability and help patients find you when they need you most.
        </p>
        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            'Toggle your availability instantly',
            'See patient requests in real-time',
            'Update your profile and specialty',
          ].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #a78bfa, #818cf8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', flexShrink: 0
              }}>✓</div>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Demo credentials hint */}
        <div style={{
          marginTop: '40px', padding: '16px', borderRadius: '12px',
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)'
        }}>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', fontWeight: '600' }}>DEMO CREDENTIALS</p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>Email: priya@demo.com</p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>Password: any password</p>
        </div>
      </div>

      {/* Right panel */}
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

          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1e1b4b', marginBottom: '8px' }}>
            Doctor Sign In
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>
            Access your doctor dashboard
          </p>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>
              Email
            </label>
            <input
              type="email" placeholder="doctor@hospital.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>
              Password
            </label>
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
            background: loading ? '#c4b5fd' : 'linear-gradient(135deg, #7c3aed, #6366f1)',
            color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '15px', fontWeight: '700',
            boxShadow: '0 4px 15px rgba(124,58,237,0.3)'
          }}>
            {loading ? 'Signing in...' : 'Sign In as Doctor'}
          </button>

          <div style={{
            textAlign: 'center', marginTop: '24px', paddingTop: '20px',
            borderTop: '1px solid #e2e8f0'
          }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>Are you a patient? </span>
            <span onClick={() => navigate('user-login')} style={{
              fontSize: '13px', color: '#7c3aed', fontWeight: '600', cursor: 'pointer'
            }}>Patient Login →</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: '10px',
  border: '1.5px solid #e2e8f0', fontSize: '14px', color: '#0f172a',
  outline: 'none', background: 'white', boxSizing: 'border-box'
}
