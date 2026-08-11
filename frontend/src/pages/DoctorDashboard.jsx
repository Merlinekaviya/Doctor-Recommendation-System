import { useState } from 'react'

export default function DoctorDashboard({ doctor, onLogout }) {
  const [available, setAvailable] = useState(doctor?.available ?? true)
  const [toggling, setToggling] = useState(false)
  const [profile, setProfile] = useState({
    name: doctor?.name || 'Dr. Doctor',
    specialty: doctor?.specialty || 'General Physician',
    phone: '+91 98765 43210',
    location: 'Chennai, Tamil Nadu',
    bio: 'Experienced physician with focus on patient care and accurate diagnosis.'
  })
  const [editMode, setEditMode] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [saved, setSaved] = useState(false)

  const toggleAvailability = () => {
    setToggling(true)
    setTimeout(() => {
      setAvailable(prev => !prev)
      setToggling(false)
    }, 600)
  }

  const saveProfile = () => {
    setSaved(true)
    setEditMode(false)
    setTimeout(() => setSaved(false), 3000)
  }

  const RECENT_REQUESTS = [
    { patient: 'Ravi K.', symptom: 'Fever and headache', time: '10 mins ago', urgent: false },
    { patient: 'Anjali M.', symptom: 'Chest pain', time: '25 mins ago', urgent: true },
    { patient: 'Suresh P.', symptom: 'Joint pain', time: '1 hour ago', urgent: false },
  ]

  return (
    <div style={{
      minHeight: '100vh', background: '#f8fafc',
      fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      {/* Navbar */}
      <nav style={{
        background: 'linear-gradient(135deg, #1e1b4b, #312e81)',
        padding: '0 32px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between', height: '64px',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #a78bfa, #818cf8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px'
          }}>👨‍⚕️</div>
          <span style={{ fontWeight: '700', fontSize: '18px', color: 'white' }}>
            Doctor <span style={{ color: '#a78bfa' }}>Portal</span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '4px' }}>
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'profile', label: '👤 Profile' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '8px 20px', borderRadius: '8px', border: 'none',
              background: activeTab === tab.id ? 'rgba(167,139,250,0.2)' : 'transparent',
              color: activeTab === tab.id ? '#a78bfa' : 'rgba(255,255,255,0.6)',
              fontWeight: activeTab === tab.id ? '600' : '500',
              cursor: 'pointer', fontSize: '14px'
            }}>{tab.label}</button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #a78bfa, #818cf8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: '700', fontSize: '14px'
          }}>
            {profile.name?.[4]?.toUpperCase() || 'D'}
          </div>
          <span style={{ fontSize: '14px', fontWeight: '500', color: 'rgba(255,255,255,0.85)' }}>
            {profile.name}
          </span>
          <button onClick={onLogout} style={{
            padding: '8px 16px', borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.2)', background: 'transparent',
            color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px'
          }}>Logout</button>
        </div>
      </nav>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div>
            <div style={{ marginBottom: '28px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
                Good morning, {profile.name.replace('Dr. ', '')} 👋
              </h1>
              <p style={{ color: '#64748b' }}>{profile.specialty} · {profile.location}</p>
            </div>

            {/* AVAILABILITY TOGGLE — Main feature */}
            <div style={{
              background: available
                ? 'linear-gradient(135deg, #f0fdf4, #dcfce7)'
                : 'linear-gradient(135deg, #fef2f2, #fee2e2)',
              border: `2px solid ${available ? '#86efac' : '#fca5a5'}`,
              borderRadius: '20px', padding: '32px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: '24px',
              transition: 'all 0.5s ease'
            }}>
              <div>
                <p style={{ fontSize: '13px', fontWeight: '600', color: available ? '#15803d' : '#dc2626', marginBottom: '6px', letterSpacing: '0.5px' }}>
                  AVAILABILITY STATUS
                </p>
                <p style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
                  {available ? '✅ You are Available' : '❌ You are Unavailable'}
                </p>
                <p style={{ fontSize: '14px', color: '#64748b' }}>
                  {available
                    ? 'Patients can see and book you right now'
                    : 'Patients will be redirected to other doctors'}
                </p>
              </div>

              {/* Big toggle switch */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div
                  onClick={toggleAvailability}
                  style={{
                    width: '80px', height: '44px', borderRadius: '50px',
                    background: available ? '#16a34a' : '#94a3b8',
                    position: 'relative', cursor: 'pointer',
                    transition: 'background 0.4s ease',
                    boxShadow: available ? '0 0 20px rgba(22,163,74,0.4)' : 'none'
                  }}
                >
                  <div style={{
                    position: 'absolute', top: '4px',
                    left: available ? '40px' : '4px',
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'white', transition: 'left 0.4s ease',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '16px'
                  }}>
                    {toggling ? '⏳' : available ? '✓' : '✕'}
                  </div>
                </div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>
                  {toggling ? 'Updating...' : 'Click to toggle'}
                </span>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
              {[
                { label: 'Today\'s Patients', value: '12', icon: '👥', color: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' },
                { label: 'Rating', value: `⭐ ${doctor?.rating || 4.8}`, icon: '⭐', color: '#fefce8', border: '#fde68a', text: '#92400e' },
                { label: 'Requests', value: '3', icon: '📋', color: '#f0fdf4', border: '#bbf7d0', text: '#15803d' },
              ].map((stat, i) => (
                <div key={i} style={{
                  background: stat.color, border: `1px solid ${stat.border}`,
                  borderRadius: '16px', padding: '20px 24px'
                }}>
                  <p style={{ fontSize: '13px', color: '#64748b', fontWeight: '600', marginBottom: '6px' }}>{stat.label}</p>
                  <p style={{ fontSize: '28px', fontWeight: '800', color: stat.text }}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Requests */}
            <div style={{
              background: 'white', borderRadius: '16px', padding: '24px',
              border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}>
              <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '16px', fontSize: '16px' }}>
                📋 Recent Patient Requests
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {RECENT_REQUESTS.map((r, i) => (
                  <div key={i} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 16px', background: '#f8fafc', borderRadius: '12px',
                    border: `1px solid ${r.urgent ? '#fca5a5' : '#e2e8f0'}`
                  }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #dbeafe, #e0f2fe)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px'
                      }}>🧑</div>
                      <div>
                        <p style={{ fontWeight: '600', color: '#0f172a', fontSize: '14px' }}>
                          {r.patient}
                          {r.urgent && <span style={{
                            marginLeft: '8px', padding: '2px 8px', borderRadius: '50px',
                            background: '#fef2f2', color: '#dc2626', fontSize: '11px', fontWeight: '700'
                          }}>URGENT</span>}
                        </p>
                        <p style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{r.symptom}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '12px', color: '#94a3b8' }}>{r.time}</p>
                      <button style={{
                        marginTop: '6px', padding: '5px 14px', borderRadius: '8px',
                        background: 'linear-gradient(135deg, #7c3aed, #6366f1)',
                        color: 'white', border: 'none', cursor: 'pointer',
                        fontSize: '12px', fontWeight: '600'
                      }}>Accept</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>My Profile</h1>
                <p style={{ color: '#64748b' }}>Update your information visible to patients</p>
              </div>
              <button onClick={editMode ? saveProfile : () => setEditMode(true)} style={{
                padding: '10px 24px', borderRadius: '10px',
                background: editMode ? 'linear-gradient(135deg, #7c3aed, #6366f1)' : 'white',
                color: editMode ? 'white' : '#7c3aed',
                border: '1.5px solid #7c3aed', cursor: 'pointer',
                fontSize: '14px', fontWeight: '600'
              }}>
                {editMode ? '💾 Save Changes' : '✏️ Edit Profile'}
              </button>
            </div>

            {saved && (
              <div style={{
                padding: '14px 18px', background: '#f0fdf4', border: '1px solid #86efac',
                borderRadius: '12px', color: '#15803d', fontWeight: '600',
                fontSize: '14px', marginBottom: '20px'
              }}>✅ Profile saved successfully!</div>
            )}

            <div style={{
              background: 'white', borderRadius: '20px', padding: '32px',
              border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}>
              {/* Avatar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{
                  width: '80px', height: '80px', borderRadius: '20px',
                  background: 'linear-gradient(135deg, #7c3aed, #6366f1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '36px'
                }}>👨‍⚕️</div>
                <div>
                  <p style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a' }}>{profile.name}</p>
                  <p style={{ color: '#7c3aed', fontWeight: '600', fontSize: '14px' }}>{profile.specialty}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {[
                  { label: 'Full Name', key: 'name', type: 'text' },
                  { label: 'Specialty', key: 'specialty', type: 'text' },
                  { label: 'Phone', key: 'phone', type: 'tel' },
                  { label: 'Location', key: 'location', type: 'text' },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      value={profile[field.key]}
                      disabled={!editMode}
                      onChange={e => setProfile({ ...profile, [field.key]: e.target.value })}
                      style={{
                        width: '100%', padding: '11px 14px', borderRadius: '10px',
                        border: '1.5px solid', borderColor: editMode ? '#a78bfa' : '#e2e8f0',
                        fontSize: '14px', color: '#0f172a',
                        background: editMode ? 'white' : '#f8fafc',
                        outline: 'none', boxSizing: 'border-box',
                        cursor: editMode ? 'text' : 'default'
                      }}
                    />
                  </div>
                ))}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>
                    Bio
                  </label>
                  <textarea
                    value={profile.bio}
                    disabled={!editMode}
                    onChange={e => setProfile({ ...profile, bio: e.target.value })}
                    rows={3}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: '10px',
                      border: '1.5px solid', borderColor: editMode ? '#a78bfa' : '#e2e8f0',
                      fontSize: '14px', color: '#0f172a',
                      background: editMode ? 'white' : '#f8fafc',
                      outline: 'none', boxSizing: 'border-box', resize: 'none',
                      fontFamily: 'inherit', cursor: editMode ? 'text' : 'default'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
