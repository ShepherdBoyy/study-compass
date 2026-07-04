import React, { useState } from "react";
import { motion } from "framer-motion";
import StudySession from "./StudySession"; // Import the StudySession component

function StudySchedulePage({ data }) {
  const [selectedTimes, setSelectedTimes] = useState({
    Monday: data.recommendedStudyTimeOnMonday || "Early morning (6 AM - 9 AM)",
    Tuesday:
      data.recommendedStudyTimeOnTuesday || "Early morning (6 AM - 9 AM)",
    Wednesday:
      data.recommendedStudyTimeOnWednesday || "Early morning (6 AM - 9 AM)",
    Thursday:
      data.recommendedStudyTimeOnThursday || "Early morning (6 AM - 9 AM)",
    Friday: data.recommendedStudyTimeOnFriday || "Early morning (6 AM - 9 AM)",
    Saturday:
      data.recommendedStudyTimeOnSaturday || "Early morning (6 AM - 9 AM)",
    Sunday: data.recommendedStudyTimeOnSunday || "Early morning (6 AM - 9 AM)",
  });

  const [activeDay, setActiveDay] = useState(null); // Track active study session

  const timeOptions = [
    "Dawn (3 AM - 6 AM)",
    "Early morning (6 AM - 9 AM)",
    "Late morning (9 AM - 12 PM)",
    "Early afternoon (12 PM - 3 PM)",
    "Late afternoon (3 PM - 6 PM)",
    "Evening (6 PM - 9 PM)",
    "Night (9 PM - 12 AM)",
    "Late night (12 AM - 3 AM)",
    "Take this day to rest or focus on other important tasks",
  ];

  const daysOfWeek = [
    { label: "Monday", key: "Monday" },
    { label: "Tuesday", key: "Tuesday" },
    { label: "Wednesday", key: "Wednesday" },
    { label: "Thursday", key: "Thursday" },
    { label: "Friday", key: "Friday" },
    { label: "Saturday", key: "Saturday" },
    { label: "Sunday", key: "Sunday" },
  ];

  // Handle start button click to initiate study session
  const handleStartSession = (day) => {
    setActiveDay(day);
  };

  // Handle the dropdown change
  const handleTimeChange = (day, newValue) => {
    setSelectedTimes((prevTimes) => ({
      ...prevTimes,
      [day]: newValue, // Update the selected time for the specific day
    }));
  };

  // Render schedule if no active session is running
  if (!activeDay) {
    return (
      <motion.div
        className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-lg p-8 border border-gray-700 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-2xl font-semibold mb-6 text-center text-white">
          Suggested Study Schedule for the Week
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {daysOfWeek.map((day) => (
            <div
              key={day.key}
              className="flex flex-col items-center justify-between bg-gradient-to-br bg-gray-800  text-white rounded-lg p-6"
            >
              <span className="font-semibold text-lg text-center mb-4">
                {day.label}
              </span>

              {/* Dropdown with pre-filled value */}
              <select
                className="bg-gray-800 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 w-full mb-4 text-center"
                value={selectedTimes[day.key]} // Pre-filled with value from the state
                onChange={(e) => handleTimeChange(day.key, e.target.value)} // Update the selected time
              >
                {timeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <button
                className="bg-green-500 hover:bg-green-400 text-white py-2 px-4 rounded-md mt-4"
                onClick={() => handleStartSession(day.key)}
              >
                Start
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  // If a session is active, render the StudySession component
  return <StudySession day={activeDay} setActiveDay={setActiveDay} />;
}

export default StudySchedulePage;
