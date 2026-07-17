import { Routes, Route } from 'react-router-dom'
import Landing       from './pages/Landing'
import Register      from './pages/Register'
import Login         from './pages/Login'
import HealthForm    from './pages/HealthForm'
import Dashboard     from './pages/Dashboard'
import Disorders     from './pages/Disorders'
import NutritionPlan from './pages/NutritionPlan'
import ExercisePlan  from './pages/ExercisePlan'
import Progress from './pages/Progress'
import Navbar        from './components/Navbar'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/"           element={<Landing />}       />
        <Route path="/register"   element={<Register />}      />
        <Route path="/login"      element={<Login />}         />
        <Route path="/assess"     element={<HealthForm />}    />
        <Route path="/dashboard"  element={<Dashboard />}     />
        <Route path="/disorders"  element={<Disorders />}     />
        <Route path="/nutrition"  element={<NutritionPlan />} />
        <Route path="/exercise"   element={<ExercisePlan />}  />
        <Route path="/progress"   element={<Progress />}  />
      </Routes>
    </div>
  )
}