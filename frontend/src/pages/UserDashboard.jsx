import { useState } from 'react'
 
const DEMO_DOCTORS = [
  { id: 1, name: 'Dr. Priya Sharma', specialty: 'General Physician', rating: 4.8, distance: '1.2 km', available: true, exp: '12 years', slots: ['9:00 AM', '10:30 AM', '2:00 PM', '4:00 PM'] },
  { id: 2, name: 'Dr. Rajesh Kumar', specialty: 'ENT Specialist', rating: 4.5, distance: '2.4 km', available: false, exp: '8 years', slots: [] },
  { id: 3, name: 'Dr. Meena Iyer', specialty: 'Cardiologist', rating: 4.9, distance: '3.1 km', available: true, exp: '15 years', slots: ['11:00 AM', '3:00 PM', '5:30 PM'] },
  { id: 4, name: 'Dr. Arjun Patel', specialty: 'Neurologist', rating: 4.7, distance: '4.2 km', available: true, exp: '10 years', slots: ['8:30 AM', '1:00 PM', '3:30 PM'] },
  { id: 5, name: 'Dr. Sneha Reddy', specialty: 'Dermatologist', rating: 4.6, distance: '2.8 km', available: true, exp: '7 years', slots: ['10:00 AM', '12:00 PM', '4:30 PM'] },
]
 
export default function UserDashboard({ user, onLogout, navigate }) {
  // ── existing state ──
  const [symptom, setSymptom] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('analyze')
 
  // ── new state ──
  const [duration, setDuration] = useState('')
  const [durationUnit, setDurationUnit] = useState('days')
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('medHistory_' + user?.email) || '[]') } catch { return [] }
  })
  const [appointments, setAppointments] = useState(() => {
    try { return JSON.parse(localStorage.getItem('appointments_' + user?.email) || '[]') } catch { return [] }
  })
  const [booking, setBooking] = useState(null)
  const [selectedSlot, setSelectedSlot] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(null)
  const [searchName, setSearchName] = useState('')
  const [specialty, setSpecialty] = useState('')
 
  // ── helpers ──
  const saveHistory = (entry) => {
    const updated = [entry, ...history].slice(0, 20)
    setHistory(updated)
    localStorage.setItem('medHistory_' + user?.email, JSON.stringify(updated))
  }
 
  const saveAppointment = (appt) => {
    const updated = [appt, ...appointments]
    setAppointments(updated)
    localStorage.setItem('appointments_' + user?.email, JSON.stringify(updated))
  }
 
  const analyzeSymptom = async () => {
    if (!symptom.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const durationText = duration ? ` for ${duration} ${durationUnit}` : ''
      const fullSymptom = symptom + durationText
      const res = await fetch('http://127.0.0.1:8000/api/symptom/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: fullSymptom })
      })
      if (!res.ok) throw new Error('Server error')
      const data = await res.json()
      setResult(data)
      // auto-save to history
      saveHistory({
        id: Date.now(),
        symptom,
        duration: duration ? `${duration} ${durationUnit}` : 'Not specified',
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        primary_specialty: data.primary_specialty,
        possible_causes: data.possible_causes,
        roadmap: data.roadmap,
        emergency: data.emergency,
      })
    } catch (err) {
      setError('Could not connect to server. Make sure backend is running on port 8000.')
    }
    setLoading(false)
  }
 
  const handleBooking = (doctor) => {
    setBooking(doctor)
    setSelectedSlot('')
    setSelectedDate('')
  }
 
  const confirmBooking = () => {
    if (!selectedSlot || !selectedDate) return
    const appt = {
      id: Date.now(),
      doctor: booking.name,
      specialty: booking.specialty,
      date: selectedDate,
      slot: selectedSlot,
      bookedOn: new Date().toLocaleDateString('en-IN'),
      symptom: symptom || 'General consultation',
      status: 'Confirmed'
    }
    saveAppointment(appt)
    setBookingSuccess(appt)
    setBooking(null)
  }
 
  const cancelAppointment = (id) => {
    const updated = appointments.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a)
    setAppointments(updated)
    localStorage.setItem('appointments_' + user?.email, JSON.stringify(updated))
  }
 
  const filteredDoctors = DEMO_DOCTORS.filter(d => {
    const matchSpec = specialty ? d.specialty.toLowerCase().includes(specialty.toLowerCase()) : true
    const matchName = searchName ? d.name.toLowerCase().includes(searchName.toLowerCase()) : true
    return matchSpec && matchName
  })
 
  const tabs = [
    { id: 'analyze', label: '🔍 Analyze' },
    { id: 'doctors', label: '👨‍⚕️ Doctors' },
    { id: 'appointments', label: '📅 Appointments' },
    { id: 'history', label: '📋 History' },
  ]
 
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
 
      {/* ── Navbar (your original style kept) ── */}
      <nav style={{
        background: 'white', borderBottom: '1px solid #e2e8f0',
        padding: '0 32px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between', height: '64px',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #38bdf8, #10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🏥</div>
          <span style={{ fontWeight: '700', fontSize: '18px', color: '#0f172a' }}>MediGuide <span style={{ color: '#0ea5e9' }}>AI</span></span>
        </div>
 
        {/* tabs — now 4 instead of 2 */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '8px 16px', borderRadius: '8px', border: 'none',
              background: activeTab === tab.id ? '#eff6ff' : 'transparent',
              color: activeTab === tab.id ? '#0ea5e9' : '#64748b',
              fontWeight: activeTab === tab.id ? '600' : '500',
              cursor: 'pointer', fontSize: '13px'
            }}>{tab.label}</button>
          ))}
        </div>
 
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '14px' }}>
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <span style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>{user?.name}</span>
          <button onClick={onLogout} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#64748b', cursor: 'pointer', fontSize: '13px' }}>Logout</button>
        </div>
      </nav>
 
      {/* ── Booking Success Toast ── */}
      {bookingSuccess && (
        <div style={{ position: 'fixed', top: '80px', right: '24px', zIndex: 999, background: 'white', borderRadius: '16px', padding: '20px 24px', boxShadow: '0 10px 40px rgba(0,0,0,0.15)', border: '1px solid #86efac', maxWidth: '320px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontWeight: '700', color: '#15803d', fontSize: '15px', marginBottom: '6px' }}>✅ Appointment Confirmed!</p>
              <p style={{ fontSize: '13px', color: '#374151' }}><b>{bookingSuccess.doctor}</b></p>
              <p style={{ fontSize: '13px', color: '#64748b' }}>{bookingSuccess.date} at {bookingSuccess.slot}</p>
            </div>
            <button onClick={() => setBookingSuccess(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '20px', padding: 0 }}>×</button>
          </div>
        </div>
      )}
 
      {/* ── Booking Modal ── */}
      {booking && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 998, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '460px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a' }}>Book Appointment</h2>
              <button onClick={() => setBooking(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', color: '#94a3b8' }}>×</button>
            </div>
            <div style={{ padding: '16px', background: '#f0f9ff', borderRadius: '12px', marginBottom: '20px', border: '1px solid #bae6fd' }}>
              <p style={{ fontWeight: '700', color: '#0f172a' }}>{booking.name}</p>
              <p style={{ fontSize: '13px', color: '#0ea5e9', marginTop: '2px' }}>{booking.specialty}</p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Select Date</label>
              <input type="date" value={selectedDate} min={new Date().toISOString().split('T')[0]} onChange={e => setSelectedDate(e.target.value)}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
            </div>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '10px' }}>Select Time Slot</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {booking.slots.map(slot => (
                  <button key={slot} onClick={() => setSelectedSlot(slot)} style={{
                    padding: '8px 16px', borderRadius: '8px', border: '1.5px solid',
                    borderColor: selectedSlot === slot ? '#0ea5e9' : '#e2e8f0',
                    background: selectedSlot === slot ? '#eff6ff' : 'white',
                    color: selectedSlot === slot ? '#0ea5e9' : '#374151',
                    fontWeight: selectedSlot === slot ? '600' : '400',
                    cursor: 'pointer', fontSize: '13px'
                  }}>{slot}</button>
                ))}
              </div>
            </div>
            <button onClick={confirmBooking} disabled={!selectedSlot || !selectedDate} style={{
              width: '100%', padding: '14px', borderRadius: '12px',
              background: (!selectedSlot || !selectedDate) ? '#e2e8f0' : 'linear-gradient(135deg, #0ea5e9, #10b981)',
              color: (!selectedSlot || !selectedDate) ? '#94a3b8' : 'white',
              border: 'none', cursor: (!selectedSlot || !selectedDate) ? 'not-allowed' : 'pointer',
              fontSize: '15px', fontWeight: '700'
            }}>Confirm Appointment</button>
          </div>
        </div>
      )}
 
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
 
        {/* ══════════════════════════════════
            ANALYZE TAB — your original + duration input added
        ══════════════════════════════════ */}
        {activeTab === 'analyze' && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
                Hello, {user?.name?.split(' ')[0]} 👋
              </h1>
              <p style={{ color: '#64748b', fontSize: '16px' }}>Tell me your symptoms and I'll find the right doctor for you.</p>
            </div>
 
            {/* Symptom Input Card — your original */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '12px' }}>Describe your symptoms</label>
              <textarea
                value={symptom}
                onChange={e => setSymptom(e.target.value)}
                placeholder="e.g. I have a fever with headache and body pain since 2 days..."
                rows={4}
                style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1.5px solid #e2e8f0', fontSize: '15px', color: '#0f172a', resize: 'none', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', lineHeight: '1.6', transition: 'border-color 0.2s' }}
                onFocus={e => e.target.style.borderColor = '#38bdf8'}
                onBlur={e => e.target.style.borderColor = '#e2e8f0'}
              />
 
              {/* ── NEW: Duration input ── */}
              <div style={{ marginTop: '14px', padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '10px' }}>
                  ⏱️ How long have you had these symptoms?
                </label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    type="number" min="1" max="365" value={duration}
                    onChange={e => setDuration(e.target.value)}
                    placeholder="e.g. 3"
                    style={{ width: '90px', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
                  />
                  <select value={durationUnit} onChange={e => setDurationUnit(e.target.value)}
                    style={{ padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '14px', outline: 'none', background: 'white', color: '#374151' }}>
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                    <option value="months">Months</option>
                  </select>
                  {duration && <span style={{ fontSize: '13px', color: '#64748b' }}>AI will factor in <b>{duration} {durationUnit}</b></span>}
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                  {[['1','days'],['2','days'],['3','days'],['1','weeks'],['2','weeks'],['1','months']].map(([d,u]) => (
                    <span key={d+u} onClick={() => { setDuration(d); setDurationUnit(u) }} style={{
                      padding: '4px 12px', borderRadius: '50px', fontSize: '12px', cursor: 'pointer',
                      background: duration===d && durationUnit===u ? '#eff6ff' : '#f1f5f9',
                      border: '1px solid', borderColor: duration===d && durationUnit===u ? '#bae6fd' : '#e2e8f0',
                      color: duration===d && durationUnit===u ? '#0369a1' : '#64748b', fontWeight: '500'
                    }}>{d} {u}</span>
                  ))}
                </div>
              </div>
 
              {/* Quick suggestions — your original */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px', marginBottom: '16px' }}>
                {['Fever & headache', 'Chest pain', 'Stomach ache', 'Joint pain', 'Skin rash'].map(s => (
                  <span key={s} onClick={() => setSymptom(s)} style={{ padding: '5px 14px', borderRadius: '50px', fontSize: '12px', background: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1', cursor: 'pointer', fontWeight: '500' }}>{s}</span>
                ))}
              </div>
 
              <button onClick={analyzeSymptom} disabled={loading || !symptom.trim()} style={{
                width: '100%', padding: '14px', borderRadius: '12px',
                background: loading || !symptom.trim() ? '#93c5fd' : 'linear-gradient(135deg, #0ea5e9, #10b981)',
                color: 'white', border: 'none', cursor: loading || !symptom.trim() ? 'not-allowed' : 'pointer',
                fontSize: '15px', fontWeight: '700', boxShadow: '0 4px 15px rgba(14,165,233,0.25)'
              }}>
                {loading ? '🤖 AI is analyzing...' : '🔍 Analyze Symptoms'}
              </button>
            </div>
 
            {error && (
              <div style={{ padding: '16px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', color: '#dc2626', fontSize: '14px', marginBottom: '24px' }}>❌ {error}</div>
            )}
 
            {/* Results — your original cards kept exactly */}
            {result && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
 
                {result.emergency && (
                  <div style={{ padding: '20px', background: '#fef2f2', border: '2px solid #fca5a5', borderRadius: '16px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '28px' }}>🚨</span>
                    <div>
                      <p style={{ fontWeight: '700', color: '#dc2626', fontSize: '16px' }}>Emergency — Go to ER Immediately</p>
                      <p style={{ color: '#ef4444', fontSize: '14px', marginTop: '4px' }}>{result.emergency_reason}</p>
                    </div>
                  </div>
                )}
 
                {/* Duration context banner — NEW */}
                {duration && (
                  <div style={{ padding: '12px 18px', background: '#fefce8', border: '1px solid #fde68a', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span>⏱️</span>
                    <p style={{ fontSize: '14px', color: '#92400e' }}>Roadmap adjusted for <b>{duration} {durationUnit}</b> of symptoms.</p>
                  </div>
                )}
 
                {/* See First */}
                <div style={{ padding: '20px 24px', background: 'linear-gradient(135deg, #eff6ff, #f0fdf4)', borderRadius: '16px', border: '1px solid #bfdbfe', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '12px', color: '#0369a1', fontWeight: '600', marginBottom: '4px' }}>SEE FIRST</p>
                    <p style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a' }}>{result.primary_specialty}</p>
                  </div>
                  <span style={{ fontSize: '40px' }}>👨‍⚕️</span>
                </div>
 
                {/* Possible Causes — your original */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '16px', fontSize: '16px' }}>🔬 Possible Causes</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {result.possible_causes?.map((c, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <div>
                          <p style={{ fontWeight: '600', color: '#0f172a', fontSize: '14px' }}>{c.cause}</p>
                          <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{c.specialty}</p>
                        </div>
                        <span style={{ padding: '4px 12px', borderRadius: '50px', fontSize: '12px', fontWeight: '600', background: c.likelihood === 'High' ? '#fef2f2' : c.likelihood === 'Medium' ? '#fefce8' : '#f0fdf4', color: c.likelihood === 'High' ? '#dc2626' : c.likelihood === 'Medium' ? '#ca8a04' : '#16a34a' }}>{c.likelihood}</span>
                      </div>
                    ))}
                  </div>
                </div>
 
                {/* Roadmap — your original */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '20px', fontSize: '16px' }}>🗺️ Your Consultation Roadmap</h3>
                  {result.roadmap?.map((step, i) => (
                    <div key={i} style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #10b981)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '14px', flexShrink: 0 }}>{step.step}</div>
                        {i < result.roadmap.length - 1 && <div style={{ width: '2px', flex: 1, background: '#e2e8f0', margin: '4px 0', minHeight: '24px' }} />}
                      </div>
                      <div style={{ paddingBottom: i < result.roadmap.length - 1 ? '20px' : '0', flex: 1 }}>
                        <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '15px' }}>{step.doctor_type}</p>
                        <p style={{ fontSize: '13px', color: '#64748b', marginTop: '3px' }}>{step.reason}</p>
                        <span style={{ display: 'inline-block', marginTop: '8px', padding: '3px 12px', borderRadius: '50px', fontSize: '12px', fontWeight: '600', background: '#eff6ff', color: '#0369a1', border: '1px solid #bfdbfe' }}>⏰ {step.urgency}</span>
                      </div>
                    </div>
                  ))}
                </div>
 
                {/* Lifestyle Tips — your original */}
                {result.lifestyle_tips?.length > 0 && (
                  <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #eff6ff)', borderRadius: '16px', padding: '20px 24px', border: '1px solid #bbf7d0' }}>
                    <h3 style={{ fontWeight: '700', color: '#15803d', marginBottom: '12px', fontSize: '15px' }}>💚 While You Wait</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {result.lifestyle_tips.map((tip, i) => (
                        <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                          <span style={{ color: '#16a34a', fontSize: '14px', marginTop: '1px' }}>✓</span>
                          <span style={{ fontSize: '14px', color: '#166534' }}>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
 
                <button onClick={() => setActiveTab('doctors')} style={{ padding: '14px', borderRadius: '12px', background: 'linear-gradient(135deg, #7c3aed, #6366f1)', color: 'white', border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: '700' }}>
                  👨‍⚕️ Find Available Doctors →
                </button>
              </div>
            )}
          </div>
        )}
 
        {/* ══════════════════════════════════
            DOCTORS TAB — your original + booking button + search
        ══════════════════════════════════ */}
        {activeTab === 'doctors' && (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Available Doctors</h1>
              <p style={{ color: '#64748b' }}>Find doctors near you — green means available now</p>
            </div>
 
            {/* Search & Filter — NEW */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
              <input type="text" placeholder="🔍 Search by doctor name..." value={searchName} onChange={e => setSearchName(e.target.value)}
                style={{ flex: 1, minWidth: '200px', padding: '11px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '14px', outline: 'none' }} />
              <select value={specialty} onChange={e => setSpecialty(e.target.value)}
                style={{ padding: '11px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '14px', outline: 'none', background: 'white', color: '#374151' }}>
                <option value="">All Specialties</option>
                <option value="General Physician">General Physician</option>
                <option value="ENT">ENT Specialist</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Dermatologist">Dermatologist</option>
              </select>
            </div>
 
            {/* Doctor cards — your original style, booking button now works */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '16px' }}>
              {filteredDoctors.map(doc => (
                <div key={doc.id} style={{ background: 'white', borderRadius: '16px', padding: '24px', border: `1.5px solid ${doc.available ? '#bbf7d0' : '#e2e8f0'}`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'transform 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                      <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, #dbeafe, #e0f2fe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>👨‍⚕️</div>
                      <div>
                        <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '15px' }}>{doc.name}</p>
                        <p style={{ fontSize: '13px', color: '#0ea5e9', fontWeight: '500', marginTop: '2px' }}>{doc.specialty}</p>
                      </div>
                    </div>
                    <div style={{ padding: '5px 14px', borderRadius: '50px', fontSize: '12px', fontWeight: '700', background: doc.available ? '#dcfce7' : '#f1f5f9', color: doc.available ? '#16a34a' : '#94a3b8', border: `1px solid ${doc.available ? '#86efac' : '#e2e8f0'}` }}>
                      {doc.available ? '● Available' : '○ Unavailable'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ textAlign: 'center' }}><p style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>⭐ {doc.rating}</p><p style={{ fontSize: '11px', color: '#94a3b8' }}>Rating</p></div>
                    <div style={{ textAlign: 'center' }}><p style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>{doc.exp}</p><p style={{ fontSize: '11px', color: '#94a3b8' }}>Experience</p></div>
                    <div style={{ textAlign: 'center' }}><p style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>{doc.distance}</p><p style={{ fontSize: '11px', color: '#94a3b8' }}>Distance</p></div>
                  </div>
                  {/* Book button now actually opens modal */}
                  <button onClick={() => doc.available && handleBooking(doc)} disabled={!doc.available} style={{ width: '100%', padding: '11px', borderRadius: '10px', background: doc.available ? 'linear-gradient(135deg, #0ea5e9, #10b981)' : '#f1f5f9', color: doc.available ? 'white' : '#94a3b8', border: 'none', cursor: doc.available ? 'pointer' : 'not-allowed', fontSize: '14px', fontWeight: '600' }}>
                    {doc.available ? '📅 Book Appointment' : 'Unavailable'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
 
        {/* ══════════════════════════════════
            APPOINTMENTS TAB — NEW
        ══════════════════════════════════ */}
        {activeTab === 'appointments' && (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>My Appointments</h1>
              <p style={{ color: '#64748b' }}>All your booked appointments in one place</p>
            </div>
            {appointments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
                <p style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>No appointments yet</p>
                <p style={{ color: '#64748b', marginBottom: '20px' }}>Book a doctor from the Doctors tab</p>
                <button onClick={() => setActiveTab('doctors')} style={{ padding: '12px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #0ea5e9, #10b981)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: '600' }}>Find a Doctor</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {appointments.map(appt => (
                  <div key={appt.id} style={{ background: 'white', borderRadius: '16px', padding: '20px 24px', border: `1.5px solid ${appt.status === 'Cancelled' ? '#fecaca' : '#bbf7d0'}`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: appt.status === 'Cancelled' ? '#fef2f2' : '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                          {appt.status === 'Cancelled' ? '❌' : '✅'}
                        </div>
                        <div>
                          <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '15px' }}>{appt.doctor}</p>
                          <p style={{ fontSize: '13px', color: '#0ea5e9', marginTop: '2px' }}>{appt.specialty}</p>
                          <p style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>📅 {appt.date} at {appt.slot}</p>
                          <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>For: {appt.symptom}</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                        <span style={{ padding: '4px 14px', borderRadius: '50px', fontSize: '12px', fontWeight: '700', background: appt.status === 'Cancelled' ? '#fef2f2' : '#dcfce7', color: appt.status === 'Cancelled' ? '#dc2626' : '#16a34a' }}>{appt.status}</span>
                        {appt.status !== 'Cancelled' && (
                          <button onClick={() => cancelAppointment(appt.id)} style={{ padding: '5px 14px', borderRadius: '8px', border: '1px solid #fecaca', background: 'white', color: '#dc2626', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Cancel</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
 
        {/* ══════════════════════════════════
            HISTORY TAB — NEW
        ══════════════════════════════════ */}
        {activeTab === 'history' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>Medical History</h1>
                <p style={{ color: '#64748b' }}>All your past symptom analyses saved automatically</p>
              </div>
              {history.length > 0 && (
                <button onClick={() => { setHistory([]); localStorage.removeItem('medHistory_' + user?.email) }}
                  style={{ padding: '8px 18px', borderRadius: '8px', border: '1px solid #fecaca', background: 'white', color: '#dc2626', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>
                  Clear History
                </button>
              )}
            </div>
            {history.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
                <p style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>No history yet</p>
                <p style={{ color: '#64748b', marginBottom: '20px' }}>Your symptom analyses will appear here automatically</p>
                <button onClick={() => setActiveTab('analyze')} style={{ padding: '12px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #0ea5e9, #10b981)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: '600' }}>Analyze Symptoms</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {history.map((h, i) => (
                  <div key={h.id || i} style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                    <div style={{ padding: '16px 20px', background: h.emergency ? '#fef2f2' : '#f8fafc', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '15px' }}>{h.symptom}</p>
                        <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '3px' }}>⏱️ {h.duration} &nbsp;·&nbsp; 🕐 {h.date} at {h.time}</p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        {h.emergency && <span style={{ padding: '3px 10px', borderRadius: '50px', background: '#fef2f2', color: '#dc2626', fontSize: '11px', fontWeight: '700', border: '1px solid #fecaca' }}>🚨 Emergency</span>}
                        <span style={{ padding: '4px 14px', borderRadius: '50px', background: '#eff6ff', color: '#0369a1', fontSize: '12px', fontWeight: '600', border: '1px solid #bfdbfe' }}>{h.primary_specialty}</span>
                      </div>
                    </div>
                    <div style={{ padding: '16px 20px' }}>
                      <p style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>POSSIBLE CAUSES</p>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                        {h.possible_causes?.map((c, j) => (
                          <span key={j} style={{ padding: '4px 12px', borderRadius: '50px', fontSize: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', color: '#374151' }}>
                            {c.cause} <span style={{ color: c.likelihood === 'High' ? '#dc2626' : c.likelihood === 'Medium' ? '#ca8a04' : '#16a34a', fontWeight: '600' }}>({c.likelihood})</span>
                          </span>
                        ))}
                      </div>
                      <p style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>ROADMAP</p>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {h.roadmap?.map((r, j) => (
                          <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '8px', background: '#f0f9ff', border: '1px solid #bae6fd' }}>
                            <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#0ea5e9', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', flexShrink: 0 }}>{r.step}</span>
                            <span style={{ fontSize: '12px', color: '#0369a1', fontWeight: '500' }}>{r.doctor_type}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
 
      </div>
    </div>
  )
}