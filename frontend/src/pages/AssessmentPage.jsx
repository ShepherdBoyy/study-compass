import { useState, useEffect } from "react";
import Header from "../components/common/Header";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import StudyPatternAnalysis from "../components/analyzer/StudyPatternAnalysis";

function AssessmentPage() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  const handleGetRecommendation = () => {
    navigate("/recommendation");
  };

  return (
    <div className="flex-1 overflow-auto relative z-10 bg-gray-900">
      <Header title="Assessment" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="relative bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold mb-8 text-center">
            {!loading && data?.analysis?.studyPatternRating
              ? data.analysis.studyPatternRating
              : "Loading..."}
          </h2>

          {loading ? (
            <div className="text-white">Loading...</div>
          ) : (
            <>
              <StudyPatternAnalysis data={data} />
            </>
          )}
        </motion.div>

        <button
          onClick={handleGetRecommendation}
          className="mt-8 bg-green-600 text-white px-4 py-2 text-lg rounded-full mx-auto block w-60 font-semibold"
        >
          Get Recommendations
        </button>
      </main>
    </div>
  );
}

export default AssessmentPage;
