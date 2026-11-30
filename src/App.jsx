import { useState } from 'react'
import { Routes, Route } from "react-router-dom";

import './App.css'
import HomePage from "./pages/homePage";
import Signup from "./pages/SignupPage"


function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Routes>

      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/signup" element={<Signup/>}></Route>

    </Routes>


   </div>
  )
}

export default App
