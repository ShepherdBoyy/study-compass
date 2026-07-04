import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import AnalyzerPage from "./pages/AnalyzerPage";
import AssessmentPage from "./pages/AssessmentPage";
import ReportPage from "./pages/ReportPage";
import RecommendationPage from "./pages/RecommendationPage";
import DevelopmentPage from "./pages/DevelopmentPage";
import Sidebar from "./components/Sidebar";
import LoginSignup from "./components/landing/LoginSignup"; // Ensure this is the correct path to your LoginSignup component

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Manage login state

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 overflow-hidden">
      {/* Conditionally Render Based on Authentication Status */}
      {isLoggedIn ? (
        <>
          <div className="fixed inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-80" />
            <div className="absolute inset-0 backdrop-blur-sm" />
          </div>
          {/* Sidebar only visible when logged in */}
          <Sidebar setIsLoggedIn={setIsLoggedIn} />

          {/* Internal Pages */}
          <Routes>
            <Route path="/" element={<AnalyzerPage />} />
            <Route path="/assessment" element={<AssessmentPage />} />
            <Route path="/recommendation" element={<RecommendationPage />} />
            <Route path="/development" element={<DevelopmentPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </>
      ) : (
        // External Page: Login/Signup route
        <Routes>
          <Route
            path="/login"
            element={<LoginSignup setIsLoggedIn={setIsLoggedIn} />}
          />
          {/* You can add other routes for signup or additional pages if needed */}
        </Routes>
      )}
    </div>
  );
}

export default App;
