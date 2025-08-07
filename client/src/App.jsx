import React from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Todo from './pages/Todo'

const App = () => {
  return (
    <Router>
      <Routes>
         <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </Router>
    
  )
}

export default App