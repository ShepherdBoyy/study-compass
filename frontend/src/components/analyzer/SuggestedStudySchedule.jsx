import React from "react";
import { motion } from "framer-motion";

const formatRecommendation = (recommendation) => {
  if (!recommendation) return [];
  // Split the recommendation by " / " to divide for each day
  return recommendation.split(" / ");
};

function SuggestedStudySchedule({ data }) {
  // Extract the recommendedStudySchedule and format it
  const studySchedule = formatRecommendation(
    data?.recommendation?.recommendedStudySchedule
  );

  // Define the days of the week
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="text-xl font-semibold mb-4 text-center">
        Study Schedule for the Week
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto">
          <tbody>
            {days.map((day, index) => (
              <tr key={index}>
                <td className="px-2 py-2 text-center text-base">{day}</td>
                <td className="px-2 py-2 text-center text-base">
                  {studySchedule[index] || "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default SuggestedStudySchedule;
