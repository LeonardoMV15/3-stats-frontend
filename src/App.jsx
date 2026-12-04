import { Routes, Route } from "react-router-dom";

import './style/App.css'
import HomePage from "./pages/homePage";
import Signup from "./pages/SignupPage"
import Login from "./pages/LoginPage"
import SideNavBar from "./components/SideNavBar"
import ProgressPage from "./pages/ProgressPage"
import Leaderboard from "./pages/Leaderboard"
import WorkoutSessions from "./pages/WorkoutSessions"
import ForumPage from "./pages/ForumPage"
import ProfilePage from "./pages/ProfilePage"
import { AuthContext } from "./context/auth.context";
import { useContext } from "react";



function App() {


  const { isLoggedIn, isLoading } = useContext(AuthContext);

  return (
   <div className="app-shell">
{!isLoading && isLoggedIn && <SideNavBar />}
    <main className="app-content">
      <Routes>
        <Route path="/" element={<HomePage/>}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/progress" element={<ProgressPage/>}></Route>
        <Route path="/leaderboard" element={<Leaderboard/>}></Route>
        <Route path="/workoutsessions" element={<WorkoutSessions/>}></Route>
        <Route path="/social-media" element={<ForumPage/>}></Route>
        <Route path="/profile" element={<ProfilePage/>}></Route>

      </Routes>
    </main>
   </div>
  )
}

export default App
