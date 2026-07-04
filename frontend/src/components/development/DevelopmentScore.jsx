import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function DevelopmentScore() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/recommendation")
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

  // Extract latest and previous scores from fetched data
  const latestScore = data?.developmentScores?.latest || null;
  const previousScore = data?.developmentScores?.previous || null;

  // Calculate the value difference between latest and previous scores
  const value =
    latestScore && previousScore
      ? latestScore.developmentScore - previousScore.developmentScore
      : null;

  // Determine the analysis based on the value
  let analysis = "";
  if (value !== null) {
    if (value <= 5) {
      analysis =
        "You have made a modest improvement, which shows that you are starting to implement the recommendations. Keep at it, and with more consistency, you’ll see even better results!";
    } else if (value <= 10) {
      analysis =
        "You’re making noticeable progress! This improvement reflects your effort to follow the recommendations. Keep up the good work, and you’ll continue to achieve even more.";
    } else if (value <= 15) {
      analysis =
        "You’ve shown significant growth, which highlights your dedication to improving your study habits. Great job! Stay consistent, and you’re well on your way to excelling further.";
    } else if (value <= 20) {
      analysis =
        "You’re making remarkable progress! Your consistent effort in applying the recommendations is paying off. Keep pushing forward—you’re doing amazing work!";
    } else if (value <= 25) {
      analysis =
        "You’ve achieved exceptional progress! Your dedication and hard work are truly paying off, and you’ve mastered the recommended strategies. Keep it up—you’re inspiring others with your success!";
    }
  } else {
    analysis = "Scores are not available. Please check back later.";
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* <h2 className="text-2xl font-bold text-white mb-4 text-center">Scores</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col items-center justify-center rounded-lg p-6">
          <span className="text-lg text-white font-semibold mb-2">
            Previous
          </span>
          <span className="text-2xl font-bold">
            {previousScore ? previousScore.developmentScore : "0"}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-lg p-6">
          <span className="text-lg text-white font-semibold mb-2">Latest</span>
          <span className="text-2xl font-bold">
            {latestScore ? latestScore.developmentScore : "0"}
          </span>
        </div>
      </div> */}

      <div>
        <div className="mt-6 p-4 bg-opacity-50 rounded-lg shadow">
          <p className="text-white text-base text-justify">{analysis}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default DevelopmentScore;
