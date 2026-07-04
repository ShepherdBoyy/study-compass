import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function StudySession({ day, setActiveDay }) {
  const [preStudyAnswers, setPreStudyAnswers] = useState({
    plannedActivities: "",
  });
  const [elapsedTime, setElapsedTime] = useState(0); // Track study time

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prevTime) => prevTime + 1);
    }, 1000);

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, []);

  const handlePreStudyChange = (e) => {
    setPreStudyAnswers({
      ...preStudyAnswers,
      [e.target.name]: e.target.value,
    });
  };

  const handleFinishSession = () => {
    // Submit post-study questions and return to schedule
    setActiveDay(null); // End the session
  };

  return (
    <motion.div
      className="bg-gray-900 text-white p-8 rounded-lg shadow-lg w-full max-w-3xl mx-auto mt-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="text-3xl font-bold mb-6">Study Session - {day}</h2>

      <div className="mb-8">
        <h4 className="text-xl mb-4">Pre-Study Questions</h4>
        <label className="block mb-2">
          What activities do you plan to focus on?
        </label>
        <textarea
          className="bg-gray-800 text-white rounded-lg p-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          name="plannedActivities"
          value={preStudyAnswers.plannedActivities}
          onChange={handlePreStudyChange}
          placeholder="Write down your planned study activities..."
          rows="4"
        />
      </div>

      <div className="flex justify-between items-center mb-8">
        <span className="text-2xl font-semibold">Elapsed Time:</span>
        <span className="text-3xl font-bold">
          {new Date(elapsedTime * 1000).toISOString().substr(11, 8)}
        </span>
      </div>

      <button
        className="bg-red-500 hover:bg-red-400 text-white py-2 px-4 rounded-lg mt-6"
        onClick={handleFinishSession}
      >
        Finish Session
      </button>
    </motion.div>
  );
}

export default StudySession;
