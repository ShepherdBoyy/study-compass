import { useState, useEffect } from "react";
import Header from "../components/common/Header";
import { motion } from "framer-motion";
import Recommendation from "../components/analyzer/Recommendation";
import SuggestedStudySchedule from "../components/analyzer/SuggestedStudySchedule";

function RecommendationPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/prediction")
      .then((response) => response.json())
      .then((fetchedData) => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 overflow-auto relative z-10 bg-gray-900">
      <Header title="Recommendation" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="relative bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {loading ? (
            <div className="text-white">Loading...</div>
          ) : (
            <>
              <Recommendation data={data} />
              <SuggestedStudySchedule data={data} />

              <motion.div
                className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-base flex items-center justify-center text-justify flex-grow">
                  Follow the recommendations for each factor mentioned here and
                  the suggested study schedule for one week. Afterward, visit
                  the report page to share which recommendations you followed.
                  This will allow you to track your progress and understand what
                  works best for you. By consistently following these tips, you
                  can improve your study routine and develop more effective
                  habits, helping you become a better and more focused student.
                  Keep an eye on your progress and make adjustments as needed to
                  maximize your learning potential.
                </span>
              </motion.div>
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
}

export default RecommendationPage;
