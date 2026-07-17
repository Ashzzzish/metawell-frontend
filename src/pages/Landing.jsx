import { Link } from 'react-router-dom'

const stats = [
  { num: '77M+', label: 'Diabetics in India',  icon: '🩸' },
  { num: '12',   label: 'Disorders Tracked',   icon: '🔬' },
  { num: '4',    label: 'AI Models',            icon: '🤖' },
  { num: '92%+', label: 'Accuracy',             icon: '🎯' },
]

const disorders = [
  { icon: '🩸', name: 'Type 2 Diabetes',   desc: 'High blood sugar due to insulin resistance',      color: '#fee2e2' },
  { icon: '⚖️', name: 'Obesity',            desc: 'Excess body fat linked to metabolic issues',      color: '#fef9c3' },
  { icon: '🦋', name: 'Hypothyroidism',     desc: 'Underactive thyroid slowing metabolism',          color: '#e0f2fe' },
  { icon: '💊', name: 'Hypertension',       desc: 'Persistently high blood pressure',               color: '#fce7f3' },
  { icon: '🔬', name: 'PCOS',               desc: 'Hormonal imbalance affecting ovaries',           color: '#ede9fe' },
  { icon: '🫀', name: 'Dyslipidemia',       desc: 'Abnormal cholesterol and lipid levels',          color: '#dcfce7' },
]

const features = [
  { icon: '🧬', title: 'AI Risk Assessment',       desc: 'Advanced XGBoost model predicts your risk for 12 metabolic disorders with 85%+ accuracy' },
  { icon: '🥗', title: 'Personalized Nutrition',   desc: 'Custom daily calorie, protein, carbs and fat targets based on your disorder and goals' },
  { icon: '🏃', title: 'Safe Exercise Plans',      desc: 'Weekly workout schedules filtered for safety based on your condition and fitness level' },
  { icon: '📈', title: 'Progress Prediction',      desc: 'AI estimates your improvement timeline based on adherence, diet quality and lifestyle' },
]

export default function Landing() {
  return (
    <div style={{fontFamily: 'sans-serif'}}>

      {/* ── HERO ───────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #062f35 0%, #0A4A52 40%, #0D6B75 70%, #12909E 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{position:'absolute',top:'-80px',right:'-80px',width:'400px',height:'400px',borderRadius:'50%',background:'rgba(255,255,255,0.03)'}} />
        <div style={{position:'absolute',bottom:'-100px',left:'-60px',width:'300px',height:'300px',borderRadius:'50%',background:'rgba(242,160,62,0.08)'}} />

        <div style={{maxWidth:'960px', margin:'0 auto', padding:'120px 24px 100px', textAlign:'center', position:'relative'}}>

          {/* Badge */}
          <div style={{
            display:'inline-flex', alignItems:'center', gap:'8px',
            background:'rgba(242,160,62,0.15)',
            border:'1px solid rgba(242,160,62,0.4)',
            color:'#F2A03E',
            fontSize:'12px', fontWeight:'700', letterSpacing:'2px',
            textTransform:'uppercase', padding:'8px 20px',
            borderRadius:'999px', marginBottom:'32px'
          }}>
            <span>✦</span> AI-Powered Metabolic Health Platform <span>✦</span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize:'60px', fontWeight:'900', color:'white',
            lineHeight:'1.15', marginBottom:'24px', letterSpacing:'-1px'
          }}>
            Know Your Risk.<br/>
            <span style={{color:'#F2A03E'}}>Protect Your Health.</span>
          </h1>

          {/* Subheading */}
          <p style={{
            fontSize:'19px', color:'rgba(255,255,255,0.75)',
            maxWidth:'580px', margin:'0 auto 48px', lineHeight:'1.8'
          }}>
            Get an AI-powered risk assessment for <strong style={{color:'white'}}>12 metabolic disorders</strong> — 
            including diabetes, PCOS, thyroid issues and more. Free, personalized and science-backed.
          </p>

          {/* Buttons */}
          <div style={{display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap', marginBottom:'60px'}}>
            <Link to="/register" style={{
              background:'#F2A03E', color:'#111',
              fontWeight:'800', padding:'16px 36px',
              borderRadius:'14px', textDecoration:'none',
              fontSize:'17px', boxShadow:'0 8px 24px rgba(242,160,62,0.4)',
              transition:'all 0.2s'
            }}>
              🚀 Start Free Assessment
            </Link>
            <Link to="/disorders" style={{
              background:'rgba(255,255,255,0.1)',
              border:'2px solid rgba(255,255,255,0.3)',
              color:'white', fontWeight:'700',
              padding:'16px 36px', borderRadius:'14px',
              textDecoration:'none', fontSize:'17px',
              backdropFilter:'blur(8px)'
            }}>
              📚 View Disorders
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{display:'flex', gap:'24px', justifyContent:'center', flexWrap:'wrap'}}>
            {['✅ Free Forever', '🔒 Privacy First', '🤖 AI-Powered', '🏥 Science-Backed'].map((t, i) => (
              <span key={i} style={{
                color:'rgba(255,255,255,0.7)', fontSize:'14px', fontWeight:'500'
              }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────── */}
      <section style={{background:'white', padding:'0 24px'}}>
        <div style={{
          maxWidth:'900px', margin:'0 auto',
          display:'grid', gridTemplateColumns:'repeat(4,1fr)',
          gap:'0', borderRadius:'0',
          boxShadow:'0 -4px 40px rgba(0,0,0,0.08)',
          transform:'translateY(-40px)',
          background:'white', borderRadius:'20px',
          overflow:'hidden'
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              padding:'32px 24px', textAlign:'center',
              borderRight: i < 3 ? '1px solid #f3f4f6' : 'none'
            }}>
              <div style={{fontSize:'32px', marginBottom:'8px'}}>{s.icon}</div>
              <div style={{fontSize:'36px', fontWeight:'900', color:'#0D6B75', lineHeight:'1'}}>{s.num}</div>
              <div style={{color:'#6b7280', fontSize:'13px', marginTop:'6px'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────── */}
      <section style={{background:'#F4F9F9', padding:'80px 24px'}}>
        <div style={{maxWidth:'960px', margin:'0 auto'}}>
          <div style={{textAlign:'center', marginBottom:'60px'}}>
            <span style={{
              background:'#dcfce7', color:'#16a34a',
              fontSize:'12px', fontWeight:'700', letterSpacing:'2px',
              textTransform:'uppercase', padding:'6px 16px', borderRadius:'999px'
            }}>
              What MetaWell Does
            </span>
            <h2 style={{fontSize:'38px', fontWeight:'800', color:'#0A4A52', marginTop:'16px', marginBottom:'12px'}}>
              Everything You Need to<br/>Manage Your Metabolic Health
            </h2>
            <p style={{color:'#6b7280', fontSize:'17px', maxWidth:'500px', margin:'0 auto'}}>
              Four powerful AI tools working together to give you a complete health picture.
            </p>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'24px'}}>
            {features.map((f, i) => (
              <div key={i} style={{
                background:'white', borderRadius:'20px',
                padding:'32px', display:'flex', gap:'20px',
                boxShadow:'0 2px 16px rgba(0,0,0,0.06)',
                alignItems:'flex-start'
              }}>
                <div style={{
                  fontSize:'36px', minWidth:'60px', height:'60px',
                  background:'#F4F9F9', borderRadius:'16px',
                  display:'flex', alignItems:'center', justifyContent:'center'
                }}>
                  {f.icon}
                </div>
                <div>
                  <h3 style={{fontSize:'18px', fontWeight:'700', color:'#0A4A52', marginBottom:'8px'}}>
                    {f.title}
                  </h3>
                  <p style={{color:'#6b7280', fontSize:'14px', lineHeight:'1.7'}}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────── */}
      <section style={{background:'white', padding:'80px 24px'}}>
        <div style={{maxWidth:'960px', margin:'0 auto'}}>
          <div style={{textAlign:'center', marginBottom:'60px'}}>
            <span style={{
              background:'#e0f2fe', color:'#0369a1',
              fontSize:'12px', fontWeight:'700', letterSpacing:'2px',
              textTransform:'uppercase', padding:'6px 16px', borderRadius:'999px'
            }}>
              How It Works
            </span>
            <h2 style={{fontSize:'38px', fontWeight:'800', color:'#0A4A52', marginTop:'16px'}}>
              3 Simple Steps to Better Health
            </h2>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'32px'}}>
            {[
              { step:'01', icon:'📋', title:'Fill Health Form',    desc:'Enter your vitals, blood markers, lifestyle habits and primary health concern in our simple 4-step form.',   color:'#fee2e2', num:'#dc2626' },
              { step:'02', icon:'🧠', title:'AI Analyzes Data',    desc:'Our machine learning models instantly process your data and assess risk across 12 metabolic disorders.',      color:'#e0f2fe', num:'#0369a1' },
              { step:'03', icon:'📊', title:'Get Your Health Plan',desc:'Receive a personalized dashboard with risk scores, nutrition targets, weekly exercise plan and timeline.',    color:'#dcfce7', num:'#16a34a' },
            ].map((item, i) => (
              <div key={i} style={{textAlign:'center', position:'relative'}}>
                {/* Step number */}
                <div style={{
                  width:'64px', height:'64px',
                  background:item.color, borderRadius:'20px',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  margin:'0 auto 20px',
                  fontSize:'22px', fontWeight:'900', color:item.num
                }}>
                  {item.step}
                </div>
                <div style={{fontSize:'48px', marginBottom:'16px'}}>{item.icon}</div>
                <h3 style={{fontSize:'20px', fontWeight:'700', color:'#0A4A52', marginBottom:'10px'}}>
                  {item.title}
                </h3>
                <p style={{color:'#6b7280', fontSize:'14px', lineHeight:'1.7'}}>{item.desc}</p>

                {/* Arrow connector */}
                {i < 2 && (
                  <div style={{
                    position:'absolute', top:'32px', right:'-20px',
                    fontSize:'24px', color:'#d1d5db'
                  }}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISORDERS ──────────────────────────────────── */}
      <section style={{background:'#F4F9F9', padding:'80px 24px'}}>
        <div style={{maxWidth:'960px', margin:'0 auto'}}>
          <div style={{textAlign:'center', marginBottom:'60px'}}>
            <span style={{
              background:'#ede9fe', color:'#7c3aed',
              fontSize:'12px', fontWeight:'700', letterSpacing:'2px',
              textTransform:'uppercase', padding:'6px 16px', borderRadius:'999px'
            }}>
              Conditions We Track
            </span>
            <h2 style={{fontSize:'38px', fontWeight:'800', color:'#0A4A52', marginTop:'16px'}}>
              12 Metabolic Disorders
            </h2>
            <p style={{color:'#6b7280', fontSize:'17px', marginTop:'8px'}}>
              Comprehensive coverage of the most common metabolic health conditions
            </p>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px'}}>
            {disorders.map((d, i) => (
              <div key={i} style={{
                background:'white', borderRadius:'16px',
                padding:'24px', display:'flex', gap:'16px',
                alignItems:'center',
                boxShadow:'0 2px 8px rgba(0,0,0,0.05)',
                border:'1px solid #f3f4f6'
              }}>
                <div style={{
                  width:'52px', height:'52px', minWidth:'52px',
                  background:d.color, borderRadius:'14px',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'26px'
                }}>
                  {d.icon}
                </div>
                <div>
                  <h3 style={{fontSize:'15px', fontWeight:'700', color:'#0A4A52', marginBottom:'4px'}}>
                    {d.name}
                  </h3>
                  <p style={{color:'#6b7280', fontSize:'12px', lineHeight:'1.5'}}>{d.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{textAlign:'center', marginTop:'40px'}}>
            <Link to="/disorders" style={{
              display:'inline-block',
              background:'white', color:'#0D6B75',
              border:'2px solid #0D6B75',
              fontWeight:'700', padding:'14px 32px',
              borderRadius:'12px', textDecoration:'none',
              fontSize:'16px'
            }}>
              View All 12 Disorders →
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL / TRUST ────────────────────────── */}
      <section style={{background:'white', padding:'80px 24px'}}>
        <div style={{maxWidth:'960px', margin:'0 auto', textAlign:'center'}}>
          <h2 style={{fontSize:'38px', fontWeight:'800', color:'#0A4A52', marginBottom:'48px'}}>
            Why MetaWell?
          </h2>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'24px'}}>
            {[
              { icon:'🔒', title:'Privacy First',      desc:'Your health data stays secure. We never sell or share your personal information with third parties.' },
              { icon:'🆓', title:'Completely Free',    desc:'MetaWell is 100% free to use. No hidden fees, no subscriptions, no credit card required.' },
              { icon:'🏥', title:'Science-Backed',     desc:'Our risk models are trained on real clinical datasets and validated against medical guidelines.' },
            ].map((item, i) => (
              <div key={i} style={{
                background:'#F4F9F9', borderRadius:'20px',
                padding:'32px 24px', textAlign:'center'
              }}>
                <div style={{fontSize:'44px', marginBottom:'16px'}}>{item.icon}</div>
                <h3 style={{fontSize:'18px', fontWeight:'700', color:'#0A4A52', marginBottom:'10px'}}>
                  {item.title}
                </h3>
                <p style={{color:'#6b7280', fontSize:'14px', lineHeight:'1.7'}}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section style={{
        background:'linear-gradient(135deg, #062f35, #0A4A52)',
        padding:'100px 24px', textAlign:'center',
        position:'relative', overflow:'hidden'
      }}>
        <div style={{position:'absolute',top:'-60px',right:'-60px',width:'300px',height:'300px',borderRadius:'50%',background:'rgba(242,160,62,0.08)'}} />
        <div style={{position:'absolute',bottom:'-80px',left:'-40px',width:'250px',height:'250px',borderRadius:'50%',background:'rgba(255,255,255,0.03)'}} />

        <div style={{maxWidth:'640px', margin:'0 auto', position:'relative'}}>
          <div style={{fontSize:'56px', marginBottom:'20px'}}>❤️</div>
          <h2 style={{fontSize:'42px', fontWeight:'900', color:'white', marginBottom:'16px', lineHeight:'1.2'}}>
            Your Health Journey<br/>Starts Today
          </h2>
          <p style={{color:'rgba(255,255,255,0.7)', fontSize:'18px', marginBottom:'40px', lineHeight:'1.7'}}>
            Join thousands of people who have already discovered their metabolic health risks 
            and taken control of their wellbeing with MetaWell.
          </p>
          <Link to="/register" style={{
            background:'#F2A03E', color:'#111',
            fontWeight:'800', padding:'18px 48px',
            borderRadius:'16px', textDecoration:'none',
            fontSize:'18px', display:'inline-block',
            boxShadow:'0 8px 32px rgba(242,160,62,0.4)'
          }}>
            🚀 Get Started — It's Free
          </Link>
          <p style={{color:'rgba(255,255,255,0.4)', fontSize:'13px', marginTop:'20px'}}>
            No credit card required • Takes less than 5 minutes
          </p>
        </div>
      </section>

    </div>
  )
}