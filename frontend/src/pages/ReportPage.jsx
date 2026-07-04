import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/common/Header";
import { useNavigate } from "react-router-dom";
import CheckboxQuestion from "../components/common/CheckboxQuestion";

function ReportPage() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    recommendedStudyHours: "",
    recommendedStudyArea: "",
    recommendedSleepHours: "",
    recommendedStudyTime: "",
    recommendedStudyFrequency: "",
    preferredStudyTime: "",
    studyDays: [],
    developmentScore: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  console.log(data);
  const navigate = useNavigate();

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  useEffect(() => {
    fetch("http://127.0.0.1:5000/recommendation")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((fetchedData) => {
        setData(fetchedData);

        // Ensure that scores are fetched from the correct part of the response
        const latestScore = fetchedData?.scores?.latest || {};

        // Calculate total score based on the latest scores
        const totalScore =
          (latestScore?.studyHoursScore || 0) +
          (latestScore?.studyAreaScore || 0) +
          (latestScore?.sleepHoursScore || 0) +
          (latestScore?.studyTimeScore || 0) +
          (latestScore?.studyFrequencyScore || 0);

        // Update formData with totalScore and other fields
        setFormData((prevFormData) => ({
          ...prevFormData,
          developmentScore: totalScore.toString(), // Store totalScore as developmentScore
          preferredStudyTime: fetchedData?.studyDays?.preferredStudyTime || "",
          studyDays: fetchedData?.studyDays?.studyDays || [],
        }));

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setValidationErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "", // Clear the error for the updated field
    }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prevData) => {
      const currentStudyDays = Array.isArray(prevData.studyDays)
        ? prevData.studyDays
        : [];
      const updatedStudyDays = checked
        ? [...currentStudyDays, value]
        : currentStudyDays.filter((day) => day !== value);

      // Sort the updated studyDays
      const sortedStudyDays = updatedStudyDays.sort(
        (a, b) => days.indexOf(a) - days.indexOf(b)
      );

      return {
        ...prevData,
        studyDays: sortedStudyDays,
      };
    });
  };

  const validateForm = () => {
    const errors = {};
    for (const field in formData) {
      if (!formData[field]) {
        errors[field] = "This field is required.";
      }
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate the form and collect errors
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors); // Display validation errors
      return;
    }

    try {
      // Send data to the backend
      console.log(formData);
      const response = await fetch("http://127.0.0.1:5000/recommendation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Backend Response:", result);
        navigate("/recommendation");
      } else {
        const errorData = await response.json();
        console.error("Error:", errorData);
        // Handle server-side validation errors if needed
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
      // Handle client-side errors (e.g., network issues)
    }
  };

  const formatRecommendationRadio = (name, recommendation) => {
    const parts = recommendation.split(" / ");
    return (
      <div className="space-y-2 mt-4 ml-6">
        {parts.map((part, index) => (
          <label key={index} className="block">
            <input
              type="radio"
              name={name}
              value={part}
              checked={formData[name] === part}
              onChange={handleInputChange}
              className="mr-2"
            />
            {part}
          </label>
        ))}
        {validationErrors[name] && (
          <span className="text-red-500 text-sm">{validationErrors[name]}</span>
        )}
      </div>
    );
  };

  const shouldShowStudyDaysCheckbox = [
    "Add one extra study day to spread your workload evenly",
    "Gradually increase to 4 days by allocating shorter sessions on additional days",
    "Extend to 6 days by adding a short session on your free day",
  ].includes(formData.recommendedStudyFrequency);

  if (shouldShowStudyDaysCheckbox && !formData.studyDays) {
    setFormData((prevFormData) => ({
      ...prevFormData,
      studyDays: data.studyDays.studyDays,
    }));
  }

  if (loading) {
    return <div className="text-center text-white">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="flex-1 overflow-auto relative z-10 bg-gray-900">
      <Header title="Report" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-center text-base text-gray-300 mb-12">
            After one week, take a moment to reflect on the recommendations
            provided. Which of these did you actively implement in your study
            routine or daily habits? This simple step helps you evaluate your
            progress, identify strategies that worked, and refine your approach
            to achieving better results in your studies and personal growth
          </p>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-8 text-white">
              <div>
                <h3 className="text-lg font-semibold">Study Hours</h3>
                {data.recommendation?.recommendedStudyHours &&
                  formatRecommendationRadio(
                    "recommendedStudyHours",
                    data.recommendation.recommendedStudyHours
                  )}
              </div>
              <div>
                <h3 className="text-lg font-semibold">Study Area</h3>
                {data.recommendation?.recommendedStudyArea &&
                  formatRecommendationRadio(
                    "recommendedStudyArea",
                    data.recommendation.recommendedStudyArea
                  )}
              </div>

              <div>
                <h3 className="text-lg font-semibold">Sleep Hours</h3>
                {data.recommendation?.recommendedSleepHours &&
                  formatRecommendationRadio(
                    "recommendedSleepHours",
                    data.recommendation.recommendedSleepHours
                  )}
              </div>

              <div>
                <h3 className="text-lg font-semibold">Study Time</h3>
                {data.recommendation?.recommendedStudyTime &&
                  formatRecommendationRadio(
                    "recommendedStudyTime",
                    data.recommendation.recommendedStudyTime
                  )}
              </div>

              <div>
                <h3 className="text-lg font-semibold">Study Frequency</h3>
                {data.recommendation?.recommendedStudyFrequency &&
                  formatRecommendationRadio(
                    "recommendedStudyFrequency",
                    data.recommendation.recommendedStudyFrequency
                  )}
              </div>
            </div>
            {shouldShowStudyDaysCheckbox && (
              <div className="mt-4">
                <CheckboxQuestion
                  question="On which days of the week do you typically study? (Select all that apply)"
                  name="studyDays"
                  options={[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ]}
                  selectedOptions={formData.studyDays}
                  onChange={handleCheckboxChange}
                />
              </div>
            )}

            <div className="text-center mt-8">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-md transition"
              >
                Submit
              </button>
            </div>
          </form>
        </motion.div>
      </main>
    </div>
  );
}

export default ReportPage;
