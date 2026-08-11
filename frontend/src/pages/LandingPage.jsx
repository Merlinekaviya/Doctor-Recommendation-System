export default function LandingPage({ navigate }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)',
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: 'white',
      overflow: 'hidden',
      position: 'relative'
    }}>

      {/* Animated background circles */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)',
        animation: 'pulse 4s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute', bottom: '-150px', left: '-150px',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)',
        animation: 'pulse 6s ease-in-out infinite reverse'
      }} />

      {/* Navbar */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 60px', borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)', position: 'relative', zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #38bdf8, #10b981)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>🏥</div>
          <span style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-0.5px' }}>
            MediGuide <span style={{ color: '#38bdf8' }}>AI</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('user-login')} style={{
            padding: '10px 24px', borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(255,255,255,0.08)', color: 'white',
            cursor: 'pointer', fontSize: '14px', fontWeight: '500',
            backdropFilter: 'blur(10px)', transition: 'all 0.2s'
          }}
            onMouseOver={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
            onMouseOut={e => e.target.style.background = 'rgba(255,255,255,0.08)'}
          >
            Patient Login
          </button>
          <button onClick={() => navigate('doctor-login')} style={{
            padding: '10px 24px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
            color: 'white', border: 'none',
            cursor: 'pointer', fontSize: '14px', fontWeight: '600',
            transition: 'all 0.2s', boxShadow: '0 4px 15px rgba(56,189,248,0.3)'
          }}>
            Doctor Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        textAlign: 'center', padding: '100px 40px 60px',
        position: 'relative', zIndex: 5
      }}>
        <div style={{
          display: 'inline-block', padding: '6px 18px', borderRadius: '50px',
          background: 'rgba(56,189,248,0.15)', border: '1px solid rgba(56,189,248,0.3)',
          fontSize: '13px', color: '#38bdf8', fontWeight: '600',
          letterSpacing: '0.5px', marginBottom: '28px'
        }}>
          ✨ AI-POWERED HEALTHCARE GUIDANCE
        </div>

        <h1 style={{
          fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: '800',
          lineHeight: '1.1', letterSpacing: '-2px', marginBottom: '24px'
        }}>
          Find the Right Doctor<br />
          <span style={{
            background: 'linear-gradient(135deg, #38bdf8, #10b981)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            For Your Symptoms
          </span>
        </h1>

        <p style={{
          fontSize: '18px', color: 'rgba(255,255,255,0.6)',
          maxWidth: '540px', margin: '0 auto 48px', lineHeight: '1.7'
        }}>
          Describe what you're feeling and get an AI-generated diagnostic roadmap
          with the right specialists to consult — in the right order.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('user-login')} style={{
            padding: '16px 40px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #38bdf8, #10b981)',
            color: 'white', border: 'none', cursor: 'pointer',
            fontSize: '16px', fontWeight: '700',
            boxShadow: '0 8px 30px rgba(56,189,248,0.35)',
            transition: 'transform 0.2s'
          }}
            onMouseOver={e => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={e => e.target.style.transform = 'translateY(0)'}
          >
            Get Started as Patient →
          </button>
          <button onClick={() => navigate('doctor-login')} style={{
            padding: '16px 40px', borderRadius: '14px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white', cursor: 'pointer',
            fontSize: '16px', fontWeight: '600',
            backdropFilter: 'blur(10px)'
          }}>
            I'm a Doctor
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div style={{
        display: 'flex', gap: '20px', justifyContent: 'center',
        padding: '0 40px 80px', flexWrap: 'wrap',
        position: 'relative', zIndex: 5
      }}>
        {[
          { icon: '🤖', title: 'AI Symptom Analysis', desc: 'Powered by Llama 3.3 — understands complex symptoms in natural language' },
          { icon: '🗺️', title: 'Diagnostic Roadmap', desc: 'Step-by-step guide on which specialists to visit and in what order' },
          { icon: '📍', title: 'Location Aware', desc: 'Find available doctors near you based on your specialty needs' },
          { icon: '⚡', title: 'Real-time Availability', desc: 'Doctors update their availability live — no wasted trips' },
        ].map((f, i) => (
          <div key={i} style={{
            width: '220px', padding: '28px 24px', borderRadius: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            transition: 'transform 0.2s, border-color 0.2s',
            cursor: 'default'
          }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.borderColor = 'rgba(56,189,248,0.4)'
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '14px' }}>{f.icon}</div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px' }}>{f.title}</div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>{f.desc}</div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
