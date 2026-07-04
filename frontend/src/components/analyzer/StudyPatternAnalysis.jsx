import React from "react";
import { motion } from "framer-motion";

function StudyPatternAnalysis({ data }) {
  // Extract analysis-related data from the "analysis" object within the data prop
  const {
    analyzedStudyHours,
    analyzedStudyArea,
    analyzedSleepHours,
    analyzedStudyTime,
    analyzedStudyFrequency,
  } = data.analysis || {};

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="text-2xl font-bold text-white mb-4 text-center">
        Analysis of Study Patterns
      </h2>
      <ul className="list-disc ml-6 space-y-4 text-white text-justify">
        <li>{analyzedStudyHours}</li>
        <li>{analyzedStudyArea}</li>
        <li>{analyzedSleepHours}</li>
        <li>{analyzedStudyTime}</li>
        <li>{analyzedStudyFrequency}</li>
      </ul>
    </motion.div>
  );
}

export default StudyPatternAnalysis;
