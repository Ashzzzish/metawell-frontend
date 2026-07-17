import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'

export default function Progress() {
  const navigate = useNavigate()
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [history, setHistory] = useState([])

  const assessment = JSON.parse(localStorage.getItem('assessment') || '{}')
  const overall_risk = assessment.overall_risk || 'low'
  const risk_num = overall_risk === 'high' ? 2 : overall_risk === 'medium' ? 1 : 0

  const [form, setForm] = useState({
    disorder_type: 0,
    risk_level:    risk_num,
    age:           parseInt(localStorage.getItem('age') || '30'),
    bmi:           22,
    adherence:     0.7,
    exercise_days: 3,
    diet_score:    6,
    sleep_hours:   7,
    stress_level:  5,
  })

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('progress_history')
    if (saved) setHistory(JSON.parse(saved))
  }, [])

  const update = (key, val) => setForm(f => ({...f, [key]: parseFloat(val)}))

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await API.post('/progress', form)
      setResult(res.data)

      // Save to history
      const newEntry = {
        date:    new Date().toLocaleDateString('en-IN'),
        weeks:   res.data.estimated_weeks,
        months:  res.data.estimated_months,
        message: res.data.message,
        habits: {
          adherence:     form.adherence,
          exercise_days: form.exercise_days,
          diet_score:    form.diet_score,
          sleep_hours:   form.sleep_hours,
          stress_level:  form.stress_level,
        }
      }

      const updatedHistory = [newEntry, ...history].slice(0, 10)
      setHistory(updatedHistory)
      localStorage.setItem('progress_history', JSON.stringify(updatedHistory))

    } catch (err) {
      setError('Something went wrong. Please try again.')
    }
    setLoading(false)
  }

  const getColor = (weeks) => {
    if (weeks <= 8)  return '#16a34a'
    if (weeks <= 16) return '#ca8a04'
    return '#dc2626'
  }

  const getBg = (weeks) => {
    if (weeks <= 8)  return '#dcfce7'
    if (weeks <= 16) return '#fef9c3'
    return '#fee2e2'
  }

  return (
    <div style={{maxWidth:'1000px', margin:'0 auto', padding:'40px 24px'}}>

      {/* Header */}
      <div style={{marginBottom:'32px'}}>
        <h1 style={{fontSize:'32px', fontWeight:'800', color:'#0A4A52', marginBottom:'8px'}}>
          📈 Progress Tracker
        </h1>
        <p style={{color:'#6b7280'}}>
          Track your health improvement timeline based on your current lifestyle habits
        </p>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'32px'}}>

        {/* LEFT — Input Form */}
        <div>
          <div style={{
            background:'white', borderRadius:'20px',
            padding:'32px', boxShadow:'0 2px 16px rgba(0,0,0,0.06)',
            marginBottom:'24px'
          }}>
            <h2 style={{fontSize:'20px', fontWeight:'700', color:'#0A4A52', marginBottom:'24px'}}>
              🎯 Your Current Habits
            </h2>

            {/* Adherence Slider */}
            <div style={{marginBottom:'20px'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                <label style={{fontWeight:'600', color:'#374151', fontSize:'14px'}}>
                  📋 Plan Adherence
                </label>
                <span style={{fontWeight:'700', color:'#0D6B75'}}>
                  {Math.round(form.adherence * 100)}%
                </span>
              </div>
              <input type="range" min="0.1" max="1" step="0.05"
                value={form.adherence}
                onChange={e => update('adherence', e.target.value)}
                style={{width:'100%', accentColor:'#0D6B75'}}
              />
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af'}}>
                <span>10% — Rarely follow plan</span>
                <span>100% — Always follow plan</span>
              </div>
            </div>

            {/* Exercise Days Slider */}
            <div style={{marginBottom:'20px'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                <label style={{fontWeight:'600', color:'#374151', fontSize:'14px'}}>
                  🏃 Exercise Days/Week
                </label>
                <span style={{fontWeight:'700', color:'#0D6B75'}}>
                  {form.exercise_days} days
                </span>
              </div>
              <input type="range" min="0" max="7" step="1"
                value={form.exercise_days}
                onChange={e => update('exercise_days', e.target.value)}
                style={{width:'100%', accentColor:'#0D6B75'}}
              />
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af'}}>
                <span>0 — No exercise</span>
                <span>7 — Every day</span>
              </div>
            </div>

            {/* Diet Score Slider */}
            <div style={{marginBottom:'20px'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                <label style={{fontWeight:'600', color:'#374151', fontSize:'14px'}}>
                  🥗 Diet Quality Score
                </label>
                <span style={{fontWeight:'700', color:'#0D6B75'}}>
                  {form.diet_score}/10
                </span>
              </div>
              <input type="range" min="0" max="10" step="0.5"
                value={form.diet_score}
                onChange={e => update('diet_score', e.target.value)}
                style={{width:'100%', accentColor:'#0D6B75'}}
              />
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af'}}>
                <span>0 — Very poor diet</span>
                <span>10 — Perfect diet</span>
              </div>
            </div>

            {/* Sleep Slider */}
            <div style={{marginBottom:'20px'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                <label style={{fontWeight:'600', color:'#374151', fontSize:'14px'}}>
                  😴 Sleep Hours/Night
                </label>
                <span style={{fontWeight:'700', color:'#0D6B75'}}>
                  {form.sleep_hours} hrs
                </span>
              </div>
              <input type="range" min="4" max="10" step="0.5"
                value={form.sleep_hours}
                onChange={e => update('sleep_hours', e.target.value)}
                style={{width:'100%', accentColor:'#0D6B75'}}
              />
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af'}}>
                <span>4 hrs — Sleep deprived</span>
                <span>10 hrs — Well rested</span>
              </div>
            </div>

            {/* Stress Slider */}
            <div style={{marginBottom:'28px'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                <label style={{fontWeight:'600', color:'#374151', fontSize:'14px'}}>
                  😤 Stress Level
                </label>
                <span style={{fontWeight:'700', color:'#0D6B75'}}>
                  {form.stress_level}/10
                </span>
              </div>
              <input type="range" min="0" max="10" step="1"
                value={form.stress_level}
                onChange={e => update('stress_level', e.target.value)}
                style={{width:'100%', accentColor:'#dc2626'}}
              />
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af'}}>
                <span>0 — No stress</span>
                <span>10 — Very high stress</span>
              </div>
            </div>

            {error && (
              <div style={{background:'#fee2e2', color:'#dc2626', padding:'12px', borderRadius:'10px', marginBottom:'16px', fontSize:'14px'}}>
                {error}
              </div>
            )}

            <button onClick={handleSubmit} disabled={loading}
              style={{
                width:'100%', background: loading ? '#9ca3af' : '#0D6B75',
                color:'white', border:'none', padding:'16px',
                borderRadius:'12px', fontWeight:'700', fontSize:'16px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}>
              {loading ? '🔄 Calculating...' : '🚀 Calculate My Progress'}
            </button>
          </div>
        </div>

        {/* RIGHT — Results */}
        <div>

          {/* Result Card */}
          {result ? (
            <div style={{
              background: getBg(result.estimated_weeks),
              borderRadius:'20px', padding:'32px',
              marginBottom:'24px', textAlign:'center',
              border:`2px solid ${getColor(result.estimated_weeks)}20`
            }}>
              <div style={{fontSize:'56px', marginBottom:'8px'}}>
                {result.estimated_weeks <= 8 ? '🚀' : result.estimated_weeks <= 16 ? '💪' : '⚠️'}
              </div>
              <div style={{fontSize:'52px', fontWeight:'900', color:getColor(result.estimated_weeks), lineHeight:'1'}}>
                {result.estimated_weeks}
              </div>
              <div style={{fontSize:'16px', fontWeight:'600', color:'#374151', marginBottom:'8px'}}>
                weeks to improvement
              </div>
              <div style={{fontSize:'14px', color:'#6b7280', marginBottom:'16px'}}>
                ≈ {result.estimated_months} months
              </div>
              <div style={{
                background:'white', borderRadius:'12px', padding:'16px',
                fontSize:'15px', fontWeight:'600', color:'#374151'
              }}>
                {result.message}
              </div>

              {/* Tips */}
              {result.tips && result.tips.length > 0 && (
                <div style={{marginTop:'16px', textAlign:'left'}}>
                  <h4 style={{fontWeight:'700', color:'#374151', marginBottom:'10px', fontSize:'14px'}}>
                    💡 Tips to Improve:
                  </h4>
                  {result.tips.map((tip, i) => (
                    <div key={i} style={{
                      background:'white', borderRadius:'10px',
                      padding:'10px 14px', marginBottom:'8px',
                      fontSize:'13px', color:'#374151',
                      display:'flex', gap:'8px', alignItems:'center'
                    }}>
                      <span>→</span> {tip}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div style={{
              background:'white', borderRadius:'20px', padding:'48px',
              textAlign:'center', boxShadow:'0 2px 16px rgba(0,0,0,0.06)',
              marginBottom:'24px'
            }}>
              <div style={{fontSize:'64px', marginBottom:'16px'}}>📊</div>
              <h3 style={{fontSize:'20px', fontWeight:'700', color:'#0A4A52', marginBottom:'8px'}}>
                Set Your Habits
              </h3>
              <p style={{color:'#6b7280', fontSize:'14px'}}>
                Adjust the sliders on the left to reflect your current lifestyle, 
                then click Calculate to see your progress timeline.
              </p>
            </div>
          )}

          {/* Habit Score Card */}
          <div style={{
            background:'white', borderRadius:'20px',
            padding:'24px', boxShadow:'0 2px 16px rgba(0,0,0,0.06)',
            marginBottom:'24px'
          }}>
            <h3 style={{fontSize:'16px', fontWeight:'700', color:'#0A4A52', marginBottom:'16px'}}>
              📊 Your Habit Score
            </h3>
            {[
              { label:'Adherence',     val: Math.round(form.adherence * 100),       max:100, unit:'%',   good:70  },
              { label:'Exercise',      val: form.exercise_days,                      max:7,   unit:'d/w', good:3   },
              { label:'Diet Quality',  val: form.diet_score,                         max:10,  unit:'/10', good:6   },
              { label:'Sleep',         val: form.sleep_hours,                        max:10,  unit:'hrs', good:7   },
              { label:'Stress',        val: 10 - form.stress_level,                 max:10,  unit:'/10', good:5   },
            ].map((h, i) => (
              <div key={i} style={{marginBottom:'12px'}}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'4px'}}>
                  <span style={{fontSize:'13px', color:'#6b7280'}}>{h.label}</span>
                  <span style={{fontSize:'13px', fontWeight:'600', color: h.val >= h.good ? '#16a34a' : '#dc2626'}}>
                    {h.val}{h.unit}
                  </span>
                </div>
                <div style={{background:'#f3f4f6', borderRadius:'999px', height:'6px'}}>
                  <div style={{
                    width:`${(h.val/h.max)*100}%`,
                    background: h.val >= h.good ? '#16a34a' : '#f59e0b',
                    height:'6px', borderRadius:'999px'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* History Section */}
      {history.length > 0 && (
        <div style={{
          background:'white', borderRadius:'20px',
          padding:'32px', boxShadow:'0 2px 16px rgba(0,0,0,0.06)',
          marginTop:'8px'
        }}>
          <h2 style={{fontSize:'20px', fontWeight:'700', color:'#0A4A52', marginBottom:'24px'}}>
            📅 Progress History
          </h2>
          <div style={{overflowX:'auto'}}>
            <table style={{width:'100%', borderCollapse:'collapse'}}>
              <thead>
                <tr style={{background:'#F4F9F9'}}>
                  {['Date','Est. Weeks','Est. Months','Adherence','Exercise','Diet','Sleep','Stress'].map((h,i) => (
                    <th key={i} style={{
                      padding:'12px 16px', textAlign:'left',
                      fontSize:'12px', fontWeight:'700',
                      color:'#6b7280', textTransform:'uppercase',
                      letterSpacing:'1px'
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={i} style={{borderBottom:'1px solid #f3f4f6'}}>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#374151', fontWeight:'600'}}>{h.date}</td>
                    <td style={{padding:'14px 16px'}}>
                      <span style={{
                        fontWeight:'700', fontSize:'14px',
                        color: getColor(h.weeks)
                      }}>{h.weeks} wks</span>
                    </td>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#6b7280'}}>{h.months} mo</td>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#374151'}}>{Math.round(h.habits.adherence*100)}%</td>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#374151'}}>{h.habits.exercise_days}d/w</td>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#374151'}}>{h.habits.diet_score}/10</td>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#374151'}}>{h.habits.sleep_hours}h</td>
                    <td style={{padding:'14px 16px', fontSize:'14px', color:'#374151'}}>{h.habits.stress_level}/10</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Clear History Button */}
          <button
            onClick={() => { setHistory([]); localStorage.removeItem('progress_history') }}
            style={{
              marginTop:'16px', background:'#fee2e2', color:'#dc2626',
              border:'none', padding:'8px 20px', borderRadius:'10px',
              fontWeight:'600', fontSize:'13px', cursor:'pointer'
            }}>
            🗑️ Clear History
          </button>
        </div>
      )}

      {/* Back Button */}
      <button onClick={() => navigate('/dashboard')}
        style={{
          marginTop:'32px', background:'#0D6B75', color:'white',
          border:'none', padding:'14px 32px', borderRadius:'12px',
          fontWeight:'700', fontSize:'16px', cursor:'pointer'
        }}>
        ← Back to Dashboard
      </button>
    </div>
  )
}