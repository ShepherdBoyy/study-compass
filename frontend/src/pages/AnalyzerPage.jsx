import { useState } from "react";
import { useNavigate } from "react-router-dom"; // For navigation
import Header from "../components/common/Header";
import SurveyQuestionnaire from "../components/analyzer/SurveyQuestionnaire";

function AnalyzerPage() {
  const navigate = useNavigate(); // Hook for navigation

  const handleSubmitSurvey = () => {
    navigate("/assessment"); // Redirect to the Assessment page
  };

  return (
    <div className="flex-1 overflow-auto relative z-10 bg-gray-900">
      <Header title="Analyze Study Patterns" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <SurveyQuestionnaire onSubmit={handleSubmitSurvey} />
      </main>
    </div>
  );
}

export default AnalyzerPage;
