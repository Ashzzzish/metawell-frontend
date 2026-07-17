import { useEffect, useState } from 'react'
import API from '../api'

const icons = ['🩸','⚖️','🦋','⚡','🔬','🫀','💉','🧪','❤️','🦴','⚠️','🧬']

export default function Disorders() {
  const [disorders, setDisorders] = useState([])
  const [selected,  setSelected]  = useState(null)
  const [loading,   setLoading]   = useState(true)

  useEffect(() => {
    API.get('/disorders')
      .then(res => { setDisorders(res.data.disorders); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh'}}>
      <div style={{color: '#0D6B75', fontSize: '20px'}}>Loading disorders...</div>
    </div>
  )

  return (
    <div style={{maxWidth: '1000px', margin: '0 auto', padding: '40px 24px'}}>
      <h1 style={{fontSize: '32px', fontWeight: '800', color: '#0A4A52', marginBottom: '8px'}}>
        Disorder Library
      </h1>
      <p style={{color: '#6b7280', marginBottom: '40px'}}>
        Learn about the 12 metabolic disorders we track and assess
      </p>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px'}}>
        {disorders.map((d, i) => (
          <div key={i}
            onClick={() => setSelected(selected?.id === d.id ? null : d)}
            style={{
              background: 'white',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: selected?.id === d.id ? '2px solid #0D6B75' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}>
            <div style={{fontSize: '40px', marginBottom: '12px'}}>{icons[i] || '🏥'}</div>
            <h3 style={{fontWeight: '700', color: '#0A4A52', marginBottom: '8px', fontSize: '16px'}}>
              {d.name}
            </h3>
            <span style={{
              fontSize: '11px',
              background: '#0D6B75',
              color: 'white',
              padding: '3px 10px',
              borderRadius: '999px',
              display: 'inline-block',
              marginBottom: '10px'
            }}>
              {d.category}
            </span>
            <p style={{color: '#6b7280', fontSize: '13px', lineHeight: '1.6'}}>{d.description}</p>

            {selected?.id === d.id && (
              <div style={{marginTop: '16px', borderTop: '1px solid #f3f4f6', paddingTop: '16px'}}>
                <div style={{marginBottom: '12px'}}>
                  <h4 style={{fontWeight: '700', fontSize: '13px', color: '#0A4A52', marginBottom: '8px'}}>
                    ⚠️ Risk Factors
                  </h4>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px'}}>
                    {d.risk_factors?.map((r, j) => (
                      <span key={j} style={{
                        fontSize: '11px',
                        background: '#fee2e2',
                        color: '#dc2626',
                        padding: '3px 10px',
                        borderRadius: '999px'
                      }}>
                        {r.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 style={{fontWeight: '700', fontSize: '13px', color: '#0A4A52', marginBottom: '8px'}}>
                    🩺 Symptoms
                  </h4>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px'}}>
                    {d.symptoms?.map((s, j) => (
                      <span key={j} style={{
                        fontSize: '11px',
                        background: '#fef9c3',
                        color: '#ca8a04',
                        padding: '3px 10px',
                        borderRadius: '999px'
                      }}>
                        {s.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}