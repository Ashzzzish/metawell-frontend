import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function NutritionPlan() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('nutrition')
    if (!saved) { navigate('/assess'); return }
    setData(JSON.parse(saved))
  }, [])

  if (!data) return (
    <div className="flex items-center justify-center min-h-screen">
      <div style={{color: '#0D6B75', fontSize: '20px'}}>Loading...</div>
    </div>
  )

  return (
    <div style={{maxWidth: '900px', margin: '0 auto', padding: '40px 24px'}}>
      <h1 style={{fontSize: '32px', fontWeight: '800', color: '#0A4A52', marginBottom: '8px'}}>
        🥗 Your Nutrition Plan
      </h1>
      <p style={{color: '#6b7280', marginBottom: '40px'}}>
        Personalized daily macro targets based on your health profile
      </p>

      {/* Daily Targets */}
      <div style={{
        background: '#0A4A52',
        borderRadius: '20px',
        padding: '32px',
        marginBottom: '32px',
        color: 'white'
      }}>
        <h2 style={{fontSize: '20px', fontWeight: '700', marginBottom: '24px'}}>
          Daily Macro Targets
        </h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', textAlign: 'center'}}>
          {[
            { label: 'Calories',  value: data.daily_targets?.calories,  unit: 'kcal', color: '#F2A03E' },
            { label: 'Protein',   value: data.daily_targets?.protein_g, unit: 'g',    color: '#22c55e' },
            { label: 'Carbs',     value: data.daily_targets?.carbs_g,   unit: 'g',    color: '#3b82f6' },
            { label: 'Fat',       value: data.daily_targets?.fat_g,     unit: 'g',    color: '#f59e0b' },
          ].map((m, i) => (
            <div key={i}>
              <div style={{fontSize: '36px', fontWeight: '900', color: m.color}}>
                {m.value}
              </div>
              <div style={{fontSize: '13px', opacity: 0.7}}>{m.unit}</div>
              <div style={{fontSize: '14px', fontWeight: '600', marginTop: '4px'}}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Meal Plan */}
      <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '20px'}}>
        Sample Meal Plan
      </h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px'}}>
        {Object.entries(data.meal_plan || {}).map(([meal, foods], i) => (
          <div key={i} style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
          }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#0A4A52',
              marginBottom: '12px',
              textTransform: 'capitalize'
            }}>
              {meal === 'breakfast' ? '🌅' : meal === 'lunch' ? '☀️' : meal === 'dinner' ? '🌙' : '🍎'} {meal}
            </h3>
            <ul style={{listStyle: 'none', padding: 0}}>
              {foods.map((food, j) => (
                <li key={j} style={{
                  padding: '8px 0',
                  borderBottom: j < foods.length - 1 ? '1px solid #f3f4f6' : 'none',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  ✓ {food}
                </li>
              ))}
            </ul>
          </div>
        ))}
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