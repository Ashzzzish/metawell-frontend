import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const riskColors = { low: '#22c55e', medium: '#f59e0b', high: '#ef4444' }

export default function Dashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const name = localStorage.getItem('name')

  useEffect(() => {
    const saved = localStorage.getItem('assessment')
    if (!saved) { navigate('/assess'); return }
    setData(JSON.parse(saved))
  }, [])

  if (!data) return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh'}}>
      <div style={{color: '#0D6B75', fontSize: '20px'}}>Loading...</div>
    </div>
  )

  const riskColor = riskColors[data.overall_risk] || '#6b7280'

  return (
    <div style={{maxWidth: '1000px', margin: '0 auto', padding: '40px 24px'}}>

      {/* Header */}
      <div style={{marginBottom: '32px'}}>
        <h1 style={{fontSize: '32px', fontWeight: '800', color: '#0A4A52'}}>
          Welcome back, {name}! 👋
        </h1>
        <p style={{color: '#6b7280', marginTop: '4px'}}>Here's your personalized health assessment</p>
</div>

<div style={{marginBottom: '24px'}}>
  <button onClick={() => navigate('/assess')}
    style={{
      background: 'white', color: '#0D6B75', border: '2px solid #0D6B75',
      padding: '10px 24px', borderRadius: '10px', fontWeight: '700',
      cursor: 'pointer', fontSize: '14px'
    }}>
    ✏️ Update My Health Data
  </button>
</div>

      {/* Overall Risk Card */}
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: '40px'
      }}>
        <div style={{textAlign: 'center', minWidth: '120px'}}>
          <div style={{fontSize: '52px', fontWeight: '900', color: riskColor}}>
            {data.overall_risk?.toUpperCase()}
          </div>
          <div style={{color: '#6b7280', marginTop: '4px', fontSize: '14px'}}>Overall Risk</div>
        </div>
        <div style={{flex: 1}}>
          <h2 style={{fontSize: '20px', fontWeight: '700', color: '#0A4A52', marginBottom: '8px'}}>
            Your Risk Assessment
          </h2>
          <p style={{color: '#6b7280', marginBottom: '16px'}}>{data.message}</p>
          <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
            <span style={{background: '#dcfce7', color: '#16a34a', padding: '6px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: '600'}}>
              Low: {Math.round(data.risk_proba?.low * 100)}%
            </span>
            <span style={{background: '#fef9c3', color: '#ca8a04', padding: '6px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: '600'}}>
              Medium: {Math.round(data.risk_proba?.medium * 100)}%
            </span>
            <span style={{background: '#fee2e2', color: '#dc2626', padding: '6px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: '600'}}>
              High: {Math.round(data.risk_proba?.high * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Disorder Risk Cards */}
      <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '20px'}}>
        Disorder Risk Breakdown
      </h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px'}}>
        {data.disorder_risks?.map((d, i) => (
          <div key={i} style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            border: '1px solid #f3f4f6'
          }}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px'}}>
              <h3 style={{fontWeight: '700', color: '#0A4A52', fontSize: '14px'}}>{d.disorder}</h3>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                padding: '3px 10px',
                borderRadius: '999px',
                background: d.risk_level === 'high' ? '#fee2e2' : d.risk_level === 'medium' ? '#fef9c3' : '#dcfce7',
                color: d.risk_level === 'high' ? '#dc2626' : d.risk_level === 'medium' ? '#ca8a04' : '#16a34a',
              }}>
                {d.risk_level?.toUpperCase()}
              </span>
            </div>
            <div style={{background: '#f3f4f6', borderRadius: '999px', height: '8px', overflow: 'hidden'}}>
              <div style={{
                height: '8px',
                borderRadius: '999px',
                width: `${d.risk_score * 100}%`,
                background: riskColors[d.risk_level]
              }} />
            </div>
            <div style={{fontSize: '12px', color: '#9ca3af', marginTop: '6px'}}>
              Risk score: {Math.round(d.risk_score * 100)}%
            </div>
          </div>
        ))}
      </div>

      {/* Action Cards */}
       <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px'}}>
        <div style={{background: '#0A4A52', borderRadius: '20px', padding: '28px', textAlign: 'center', color: 'white'}}>
          <div style={{fontSize: '40px', marginBottom: '12px'}}>🥗</div>
          <h3 style={{fontWeight: '700', fontSize: '18px', marginBottom: '8px'}}>Nutrition Plan</h3>
          <p style={{opacity: 0.7, fontSize: '14px', marginBottom: '16px'}}>View your personalized daily macro targets</p>
          <button onClick={() => navigate('/nutrition')}
            style={{background: 'white', color: '#0A4A52', border: 'none', padding: '10px 24px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer'}}>
            View Plan
          </button>
        </div>
        <div style={{background: '#F2A03E', borderRadius: '20px', padding: '28px', textAlign: 'center'}}>
          <div style={{fontSize: '40px', marginBottom: '12px'}}>🏃</div>
          <h3 style={{fontWeight: '700', fontSize: '18px', marginBottom: '8px', color: '#111'}}>Exercise Plan</h3>
          <p style={{color: '#333', fontSize: '14px', marginBottom: '16px'}}>View your weekly workout schedule</p>
          <button onClick={() => navigate('/exercise')}
            style={{background: '#111', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer'}}>
            View Plan
          </button>
        </div>
        <div style={{background: 'white', borderRadius: '20px', padding: '28px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <div style={{fontSize: '40px', marginBottom: '12px'}}>📚</div>
          <h3 style={{fontWeight: '700', fontSize: '18px', marginBottom: '8px', color: '#0A4A52'}}>Disorder Library</h3>
          <p style={{color: '#6b7280', fontSize: '14px', marginBottom: '16px'}}>Learn about your conditions</p>
          <button onClick={() => navigate('/disorders')}
            style={{background: '#0D6B75', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer'}}>
            Explore
          </button>
        </div>
      <div style={{background:'linear-gradient(135deg,#7c3aed,#a855f7)', borderRadius:'20px', padding:'28px', textAlign:'center', color:'white'}}>
          <div style={{fontSize:'40px', marginBottom:'12px'}}>📈</div>
          <h3 style={{fontWeight:'700', fontSize:'18px', marginBottom:'8px'}}>Track Progress</h3>
          <p style={{opacity:0.8, fontSize:'14px', marginBottom:'16px'}}>Monitor your health improvement over time</p>
          <button onClick={() => navigate('/progress')}
            style={{background:'white', color:'#7c3aed', border:'none', padding:'10px 24px', borderRadius:'10px', fontWeight:'700', cursor:'pointer'}}>
            View Progress
          </button>
        </div>
      </div>
    </div>
  )
}