import React from "react";
import { motion } from "framer-motion";

function Recommendation({ data }) {
  const {
    recommendedStudyHours,
    recommendedStudyConditions,
    recommendedStudyArea,
    recommendedApplicationsDistracted,
    recommendedSleepHours,
    recommendedMostInterferingDailyActivities,
    recommendedStudyFrequency,
  } = data;

  // Function to split the recommendation text into good, better, and best
  const formatRecommendation = (recommendation) => {
    const [good, better, best] = recommendation.split(" / ");
    return (
      <ul className="list-disc ml-12 space-y-2">
        <li>{good}</li>
        <li>{better}</li>
        <li>{best}</li>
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
          <h3 className="text-lg font-semibold">Study Conditions</h3>
          {formatRecommendation(recommendedStudyConditions)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Study Area</h3>
          {formatRecommendation(recommendedStudyArea)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Applications Distracted</h3>
          {formatRecommendation(recommendedApplicationsDistracted)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">Sleep Hours</h3>
          {formatRecommendation(recommendedSleepHours)}
        </div>
        <div>
          <h3 className="text-lg font-semibold">
            Interfering Daily Activities
          </h3>
          {formatRecommendation(recommendedMostInterferingDailyActivities)}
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
