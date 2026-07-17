import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ExercisePlan() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('exercise')
    if (!saved) { navigate('/assess'); return }
    setData(JSON.parse(saved))
  }, [])

  if (!data) return (
    <div className="flex items-center justify-center min-h-screen">
      <div style={{color: '#0D6B75', fontSize: '20px'}}>Loading...</div>
    </div>
  )

  const intensityColors = {
    Low:      { bg: '#dcfce7', text: '#16a34a' },
    Moderate: { bg: '#fef9c3', text: '#ca8a04' },
    High:     { bg: '#fee2e2', text: '#dc2626' },
    Rest:     { bg: '#f3f4f6', text: '#6b7280' },
  }

  return (
    <div style={{maxWidth: '900px', margin: '0 auto', padding: '40px 24px'}}>
      <h1 style={{fontSize: '32px', fontWeight: '800', color: '#0A4A52', marginBottom: '8px'}}>
        🏃 Your Exercise Plan
      </h1>
      <p style={{color: '#6b7280', marginBottom: '40px'}}>
        Weekly workout schedule tailored to your health condition
      </p>

      {/* Summary */}
      <div style={{
        background: '#F2A03E',
        borderRadius: '20px',
        padding: '24px 32px',
        marginBottom: '32px',
        display: 'flex',
        gap: '40px',
        alignItems: 'center'
      }}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '36px', fontWeight: '900', color: '#111'}}>
            {data.summary?.exercise_days}
          </div>
          <div style={{fontSize: '13px', color: '#333'}}>Exercise Days</div>
        </div>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '36px', fontWeight: '900', color: '#111'}}>
            {data.summary?.rest_days}
          </div>
          <div style={{fontSize: '13px', color: '#333'}}>Rest Days</div>
        </div>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '20px', fontWeight: '700', color: '#111'}}>
            {data.summary?.duration}
          </div>
          <div style={{fontSize: '13px', color: '#333'}}>Per Session</div>
        </div>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '20px', fontWeight: '700', color: '#111'}}>
            {data.summary?.intensity}
          </div>
          <div style={{fontSize: '13px', color: '#333'}}>Intensity</div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '20px'}}>
        Weekly Schedule
      </h2>
      <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
        {Object.entries(data.week_schedule || {}).map(([day, details], i) => {
          const colors = intensityColors[details.intensity] || intensityColors.Rest
          const isRest = details.exercise === 'Rest Day'
          return (
            <div key={i} style={{
              background: 'white',
              borderRadius: '16px',
              padding: '20px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              opacity: isRest ? 0.6 : 1
            }}>
              <div style={{fontWeight: '700', color: '#0A4A52', width: '120px'}}>{day}</div>
              <div style={{flex: 1, fontWeight: '600', color: isRest ? '#9ca3af' : '#111'}}>
                {isRest ? '😴 Rest Day' : `💪 ${details.exercise}`}
              </div>
              {!isRest && (
                <>
                  <div style={{color: '#6b7280', fontSize: '14px', marginRight: '16px'}}>
                    ⏱ {details.duration}
                  </div>
                  <span style={{
                    background: colors.bg,
                    color: colors.text,
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: '700'
                  }}>
                    {details.intensity}
                  </span>
                </>
              )}
            </div>
          )
        })}
      </div>

      {/* Recommended Exercise */}
      <div style={{
        background: '#0A4A52',
        borderRadius: '20px',
        padding: '24px 32px',
        marginTop: '32px',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{fontSize: '14px', opacity: 0.7, marginBottom: '8px'}}>AI Recommended Exercise</div>
        <div style={{fontSize: '28px', fontWeight: '800'}}>{data.recommended}</div>
      </div>

      {/* Back Button */}
      <button onClick={() => navigate('/dashboard')}
        style={{
          marginTop: '32px',
          background: '#0D6B75',
          color: 'white',
          border: 'none',
          padding: '14px 32px',
          borderRadius: '12px',
          fontWeight: '700',
          fontSize: '16px',
          cursor: 'pointer'
        }}>
        ← Back to Dashboard
      </button>
    </div>
  )
}