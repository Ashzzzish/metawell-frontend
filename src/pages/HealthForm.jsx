import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'

const steps = ['Personal', 'Symptoms', 'Lifestyle', 'Submit']

const symptomFields = [
  { key: 'polyuria',           label: 'Frequent urination (Polyuria)' },
  { key: 'polydipsia',         label: 'Excessive thirst (Polydipsia)' },
  { key: 'sudden_weight_loss', label: 'Sudden weight loss' },
  { key: 'weakness',           label: 'Weakness / fatigue' },
  { key: 'polyphagia',         label: 'Excessive hunger (Polyphagia)' },
  { key: 'genital_thrush',     label: 'Genital thrush' },
  { key: 'visual_blurring',    label: 'Blurred vision' },
  { key: 'itching',            label: 'Itching' },
  { key: 'irritability',       label: 'Irritability' },
  { key: 'delayed_healing',    label: 'Delayed wound healing' },
  { key: 'partial_paresis',    label: 'Partial paresis (muscle weakness)' },
  { key: 'muscle_stiffness',   label: 'Muscle stiffness' },
  { key: 'alopecia',           label: 'Alopecia (hair loss)' },
  { key: 'obesity',            label: 'Obesity' },
]

export default function HealthForm() {
  const navigate = useNavigate()
  const [step, setStep]       = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const [form, setForm] = useState({
    weight_kg:      '',
    height_cm:      '',
    age:            '',
    gender:         1,
    // ── symptoms (0 = No, 1 = Yes)
    polyuria:           0,
    polydipsia:          0,
    sudden_weight_loss:  0,
    weakness:            0,
    polyphagia:          0,
    genital_thrush:      0,
    visual_blurring:     0,
    itching:             0,
    irritability:        0,
    delayed_healing:     0,
    partial_paresis:     0,
    muscle_stiffness:    0,
    alopecia:            0,
    obesity:             0,
    // ── optional clinical fields still logged for history/UI
    blood_glucose:  '',
    blood_pressure: '',
    cholesterol:    '',
    thyroid_tsh:    '',
    activity_level: 1,
    // ── used by nutrition/exercise endpoints
    disorder_type:  0,
    fitness_level:  0,
    goal:           0,
    sleep_hours:    7,
    stress_level:   5,
  })

  const update = (key, val) => setForm(f => ({...f, [key]: val}))
  const toggleSymptom = (key) => setForm(f => ({...f, [key]: f[key] ? 0 : 1}))

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    const user_id = localStorage.getItem('user_id')
    const age     = parseInt(form.age || localStorage.getItem('age') || '30')
    const bmi     = parseFloat(form.weight_kg) / ((parseFloat(form.height_cm)/100)**2)

    try {
      // 1. Risk Assessment
      const assessRes = await API.post('/assess', {
        user_id,
        age,
        gender:             parseInt(form.gender),
        polyuria:            parseInt(form.polyuria),
        polydipsia:          parseInt(form.polydipsia),
        sudden_weight_loss:  parseInt(form.sudden_weight_loss),
        weakness:            parseInt(form.weakness),
        polyphagia:          parseInt(form.polyphagia),
        genital_thrush:      parseInt(form.genital_thrush),
        visual_blurring:     parseInt(form.visual_blurring),
        itching:             parseInt(form.itching),
        irritability:        parseInt(form.irritability),
        delayed_healing:     parseInt(form.delayed_healing),
        partial_paresis:     parseInt(form.partial_paresis),
        muscle_stiffness:    parseInt(form.muscle_stiffness),
        alopecia:            parseInt(form.alopecia),
        obesity:             parseInt(form.obesity),
        weight_kg:           parseFloat(form.weight_kg),
        height_cm:           parseFloat(form.height_cm),
        blood_glucose:       form.blood_glucose ? parseFloat(form.blood_glucose) : 0,
        blood_pressure:      form.blood_pressure ? parseFloat(form.blood_pressure) : 90,
        cholesterol:         form.cholesterol ? parseFloat(form.cholesterol) : 180,
        thyroid_tsh:         form.thyroid_tsh ? parseFloat(form.thyroid_tsh) : 2.5,
        activity_level:      parseInt(form.activity_level),
      })

      const overall_risk = assessRes.data.overall_risk
      const risk_num = overall_risk === 'high' ? 2 : overall_risk === 'medium' ? 1 : 0

      // 2. Nutrition Plan
      const nutritionRes = await API.post('/nutrition-plan', {
        user_id,
        disorder_type: parseInt(form.disorder_type),
        risk_level:    risk_num,
        weight_kg:     parseFloat(form.weight_kg),
        height_cm:     parseFloat(form.height_cm),
        age,
        activity:      parseInt(form.activity_level),
        goal:          parseInt(form.goal),
        gender:        parseInt(form.gender),
      })

      // 3. Exercise Plan
      const exerciseRes = await API.post('/exercise-plan', {
        user_id,
        disorder_type: parseInt(form.disorder_type),
        risk_level:    risk_num,
        fitness_level: parseInt(form.fitness_level),
        age,
        bmi,
        weight_kg: parseFloat(form.weight_kg),
      })

      // Save all to localStorage
      localStorage.setItem('assessment', JSON.stringify(assessRes.data))
      localStorage.setItem('nutrition',  JSON.stringify(nutritionRes.data))
      localStorage.setItem('exercise',   JSON.stringify(exerciseRes.data))

      navigate('/dashboard')

    } catch (err) {
      setError('Something went wrong. Please check your inputs.')
      console.error(err)
    }
    setLoading(false)
  }

  return (
    <div style={{minHeight: '100vh', background: '#F4F9F9', padding: '48px 24px'}}>
  <div style={{maxWidth: '700px', margin: '0 auto'}}>

        {/* Progress Steps */}
        <div className="flex justify-between mb-10">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                ${i <= step ? 'bg-teal-mid text-white' : 'bg-gray-200 text-gray-500'}`}
                style={{background: i <= step ? '#0D6B75' : '#e5e7eb', color: i <= step ? 'white' : '#6b7280'}}>
                {i + 1}
              </div>
              <span style={{color: i <= step ? '#0D6B75' : '#9ca3af'}}
                className="ml-2 text-sm font-medium hidden md:block">
                {s}
              </span>
              {i < steps.length - 1 && (
                <div className={`w-16 h-1 mx-2`}
                  style={{background: i < step ? '#0D6B75' : '#e5e7eb'}} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8">

          {/* Step 0 — Personal */}
          {step === 0 && (
            <div>
              <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '24px'}}>
                Personal Info
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input type="number" placeholder="30"
                    value={form.age} onChange={e => update('age', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select value={form.gender} onChange={e => update('gender', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none">
                    <option value={1}>Male</option>
                    <option value={0}>Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                  <input type="number" placeholder="70"
                    value={form.weight_kg} onChange={e => update('weight_kg', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                  <input type="number" placeholder="170"
                    value={form.height_cm} onChange={e => update('height_cm', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Concern</label>
                  <select value={form.disorder_type} onChange={e => update('disorder_type', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none">
                    <option value={0}>Diabetes</option>
                    <option value={1}>Obesity</option>
                    <option value={2}>Hypothyroidism</option>
                    <option value={3}>Hypertension</option>
                    <option value={4}>PCOS</option>
                    <option value={5}>NAFLD</option>
                    <option value={6}>Dyslipidemia</option>
                  </select>
                </div>
              </div>

              <h3 style={{fontSize: '16px', fontWeight: '700', color: '#0A4A52', margin: '24px 0 12px'}}>
                Optional Clinical Values
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'blood_glucose',  label: 'Blood Glucose (mg/dL)', placeholder: '100' },
                  { key: 'blood_pressure', label: 'Blood Pressure (mmHg)',  placeholder: '80'  },
                  { key: 'cholesterol',    label: 'Cholesterol (mg/dL)',    placeholder: '180' },
                  { key: 'thyroid_tsh',    label: 'Thyroid TSH (mIU/L)',    placeholder: '2.5' },
                ].map(field => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                    <input type="number" placeholder={field.placeholder}
                      value={form[field.key]} onChange={e => update(field.key, e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 1 — Symptoms */}
          {step === 1 && (
            <div>
              <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '8px'}}>
                Symptoms
              </h2>
              <p style={{color: '#6b7280', marginBottom: '20px', fontSize: '14px'}}>
                Select any symptoms you're currently experiencing.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {symptomFields.map(({key, label}) => (
                  <label key={key}
                    onClick={() => toggleSymptom(key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: form[key] ? '2px solid #0D6B75' : '1px solid #e5e7eb',
                      background: form[key] ? '#EAF6F6' : 'white',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: '#374151',
                    }}>
                    <input
                      type="checkbox"
                      checked={!!form[key]}
                      onChange={() => toggleSymptom(key)}
                      style={{width: '16px', height: '16px', accentColor: '#0D6B75'}}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 — Lifestyle */}
          {step === 2 && (
            <div>
              <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '24px'}}>
                Lifestyle
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Activity Level</label>
                  <select value={form.activity_level} onChange={e => update('activity_level', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none">
                    <option value={0}>Sedentary</option>
                    <option value={1}>Light (1-3 days/week)</option>
                    <option value={2}>Moderate (3-5 days/week)</option>
                    <option value={3}>Active (6-7 days/week)</option>
                    <option value={4}>Very Active</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fitness Level</label>
                  <select value={form.fitness_level} onChange={e => update('fitness_level', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none">
                    <option value={0}>Beginner</option>
                    <option value={1}>Intermediate</option>
                    <option value={2}>Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Goal</label>
                  <select value={form.goal} onChange={e => update('goal', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none">
                    <option value={0}>Lose Weight</option>
                    <option value={1}>Maintain Weight</option>
                    <option value={2}>Gain Weight</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sleep (hours/night)</label>
                    <input type="number" placeholder="7"
                      value={form.sleep_hours} onChange={e => update('sleep_hours', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stress Level (0-10)</label>
                    <input type="number" min="0" max="10" placeholder="5"
                      value={form.stress_level} onChange={e => update('stress_level', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3 — Submit */}
          {step === 3 && (
            <div className="text-center py-8">
              <div style={{fontSize: '64px', marginBottom: '24px'}}>🤖</div>
              <h2 style={{fontSize: '24px', fontWeight: '700', color: '#0A4A52', marginBottom: '12px'}}>
                Ready for Analysis!
              </h2>
              <p style={{color: '#6b7280', marginBottom: '32px'}}>
                Our AI will analyze your health data and generate personalized recommendations.
              </p>
              {error && (
                <div style={{background: '#fef2f2', color: '#dc2626', padding: '12px 16px', borderRadius: '12px', marginBottom: '24px'}}>
                  {error}
                </div>
              )}
              <button onClick={handleSubmit} disabled={loading}
                style={{
                  background: loading ? '#9ca3af' : '#0D6B75',
                  color: 'white',
                  border: 'none',
                  padding: '16px 48px',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '18px',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}>
                {loading ? '🔄 Analyzing...' : '🚀 Generate My Plan'}
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)}
                style={{
                  border: '1px solid #e5e7eb',
                  background: 'white',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  color: '#374151'
                }}>
                ← Back
              </button>
            )}
            {step < 3 && (
              <button onClick={() => setStep(s => s + 1)}
                style={{
                  background: '#0D6B75',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  marginLeft: 'auto'
                }}>
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}