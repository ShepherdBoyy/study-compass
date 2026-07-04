import React from "react";
import { motion } from "framer-motion";

function Recommendation({ data }) {
  // Extract recommendation-related data from the "recommendation" object within the data prop
  const {
    recommendedStudyHours,
    recommendedStudyArea,
    recommendedSleepHours,
    recommendedStudyTime,
    recommendedStudyFrequency,
  } = data.recommendation || {};

  // Function to split the recommendation text into good, better, and best
  const formatRecommendation = (recommendation) => {
    if (!recommendation) return null; // safeguard in case recommendation is undefined

    // Split the recommendation by " / "
    const parts = recommendation.split(" / ");

    // Dynamically generate list items based on the number of parts
    return (
      <ul className="list-disc ml-12 space-y-2">
        {parts.map((part, index) => (
          <li key={index}>{part}</li>
        ))}
      </ul>
    );
  };

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="text-2xl font-bold text-white mb-4 text-center">
        Recommendations
      </h2>
      <div className="grid grid-cols-2 gap-8 text-white text-justify">
        <div>
          <h3 className="text-lg font-semibold">Study Hours</h3>
          {formatRecommendation(recommendedStudyHours)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Study Area</h3>
          {formatRecommendation(recommendedStudyArea)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Sleep Hours</h3>
          {formatRecommendation(recommendedSleepHours)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Study Time</h3>
          {formatRecommendation(recommendedStudyTime)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Study Frequency</h3>
          {formatRecommendation(recommendedStudyFrequency)}
        </div>
      </div>
    </motion.div>
  );
}

export default Recommendation;
