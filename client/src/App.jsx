import { Routes, Route, Navigate } from 'react-router'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Subjects from './pages/Subjects.jsx'
import SubjectDetail from './pages/SubjectDetail.jsx'
import Explain from './pages/Explain.jsx'
import Dialog from './pages/Dialog.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/subjects" element={<Subjects />} />
      <Route path="/subjects/:subjectId" element={<SubjectDetail />} />
      <Route path= "/subjects/:subjectId/explain" element = {<Explain/>}/>
      <Route path= "/subjects/:subjectId/Dialog" element = {<Dialog/>}/>

    </Routes>
  )
}

export default App