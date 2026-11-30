import { useState } from 'react'
import { Routes, Route } from "react-router-dom";

import './App.css'
import HomePage from "./pages/homePage";
import Signup from "./pages/SignupPage"
import Login from "./pages/LoginPage"
import SideNavBar from "./components/SideNavBar"
import ProgressPage from "./pages/ProgressPage"
import Leaderboard from "./pages/Leaderboard"
import WorkoutSessions from "./pages/WorkoutSessions"



function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <SideNavBar/>


    <Routes>

      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/signup" element={<Signup/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/progress" element={<ProgressPage/>}></Route>
      <Route path="/leaderboard" element={<Leaderboard/>}></Route>
      <Route path="/workoutsessions" element={<WorkoutSessions/>}></Route>



    </Routes>


   </div>
  )
}

export default App
