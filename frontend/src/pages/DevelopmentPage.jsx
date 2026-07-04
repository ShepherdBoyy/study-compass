import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Header from "../components/common/Header";
import DevelopmentScore from "../components/development/DevelopmentScore";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DevelopmentPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Fetch the API data
    const fetchData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:5000/recommendation");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  if (!data) {
    return <div>Loading...</div>; // Add loading state
  }

  const { progression } = data;

  // Function to generate chart data for each score
  const generateChartData = (scoreKey) => {
    return {
      labels: progression.map((_, index) => `Week ${index + 1}`), // Use 'Week 1', 'Week 2', etc.
      datasets: [
        {
          data: progression.map((entry) => entry[scoreKey]),
          borderColor: "#34D399", // Cool green color for the line
          fill: false,
          borderWidth: 2,
        },
      ],
    };
  };

  // Options for line charts (enable x-axis labels for weeks)
  const chartOptions = {
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        display: true, // Enable display of the x-axis
        title: {
          display: true,
          text: "Week", // Add 'Week' as the title of the x-axis
          color: "#9CA3AF",
        },
        ticks: {
          color: "#9CA3AF", // Light gray for the x-axis labels
        },
      },
      y: {
        display: false, // You can set this to true if you want to display y-axis labels
      },
    },
    elements: {
      line: {
        tension: 0.3, // Add slight curvature to the lines
      },
    },
  };

  return (
    <div className="flex-1 overflow-auto relative z-10 bg-gray-900">
      <Header title="Development" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="relative bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Grid for Line Charts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Sleep Hours Score Chart */}
            <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
              <h3 className="text-md text-center font-semibold text-gray-200 mb-2">
                Sleep Hours
              </h3>
              <Line
                data={generateChartData("sleepHoursScore")}
                options={chartOptions}
              />
            </div>

            {/* Study Area Score Chart */}
            <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
              <h3 className="text-md font-semibold text-center text-gray-200 mb-2">
                Study Area
              </h3>
              <Line
                data={generateChartData("studyAreaScore")}
                options={chartOptions}
              />
            </div>

            {/* Study Frequency Score Chart */}
            <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
              <h3 className="text-md text-center font-semibold text-gray-200 mb-2">
                Study Frequency
              </h3>
              <Line
                data={generateChartData("studyFrequencyScore")}
                options={chartOptions}
              />
            </div>

            {/* Study Hours Score Chart */}
            <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
              <h3 className="text-md text-center font-semibold text-gray-200 mb-2">
                Study Hours
              </h3>
              <Line
                data={generateChartData("studyHoursScore")}
                options={chartOptions}
              />
            </div>

            {/* Study Time Score Chart */}
            <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
              <h3 className="text-md text-center font-semibold text-gray-200 mb-2">
                Study Time
              </h3>
              <Line
                data={generateChartData("studyTimeScore")}
                options={chartOptions}
              />
            </div>
          </div>
        </motion.div>

        {/* Keep the DevelopmentScore component */}
        <DevelopmentScore />
      </main>
    </div>
  );
};

export default DevelopmentPage;
