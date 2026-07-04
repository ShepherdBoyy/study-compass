import { useState } from "react";
import { motion } from "framer-motion";
import CheckboxQuestion from "../common/CheckboxQuestion";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const SurveyQuestionnaire = ({ onSubmit }) => {
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({
    studyHours: "",
    studyArea: "",
    sleepHours: "",
    preferredStudyTime: "",
    studyFrequency: [],
    developmentScore: 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "studyHours",
      "studyArea",
      "sleepHours",
      "preferredStudyTime",
    ];

    const requiredCheckboxFields = ["studyFrequency"];

    for (let field of requiredFields) {
      if (!formData[field]) {
        alert(
          `Please fill in the ${field
            .replace(/([A-Z])/g, " $1")
            .toLowerCase()}.`
        );
        return;
      }
    }

    for (let checkboxField of requiredCheckboxFields) {
      if (!formData[checkboxField] || formData[checkboxField].length === 0) {
        alert(
          `Please select at least one option for ${checkboxField
            .replace(/([A-Z])/g, " $1")
            .toLowerCase()}.`
        );
        return;
      }
    }

    try {
      // Clear all data from the 'Score' table before submitting
      const clearResponse = await fetch("http://127.0.0.1:5000/clear_scores", {
        method: "DELETE",
      });

      if (clearResponse.ok) {
        console.log("All scores deleted successfully");

        // Now submit the form data
        const response = await fetch("http://127.0.0.1:5000/prediction", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          const result = await response.json();
          console.log("Backend Response:", result);
          onSubmit(); // Navigate to the Assessment page
        } else {
          const errorData = await response.json();
          console.error("Error:", errorData);
        }
      } else {
        console.error("Failed to clear scores");
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
    }

    console.log(formData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Handling radio buttons
    if (type === "radio") {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }

    // Handling checkbox inputs
    if (type === "checkbox") {
      setFormData((prevData) => {
        // Add or remove the checkbox value
        const updatedValues = checked
          ? [...prevData[name], value]
          : prevData[name].filter((item) => item !== value);

        // Sort the updated values based on the predefined order of distractingApplications
        const sortedValues = updatedValues.sort(
          (a, b) => days.indexOf(a) - days.indexOf(b)
        );

        return {
          ...prevData,
          [name]: sortedValues,
        };
      });
    }

    // Handling changes for study time on each day (studyTimeOnMonday, studyTimeOnTuesday, etc.)
    if (name.startsWith("studyTimeOn")) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <motion.div
        className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="grid grid-cols-1 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-2">
              On average, how many hours do you study each day?
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Less than 1 hour",
                "1 - 2 hours",
                "3 - 4 hours",
                "5 - 6 hours",
                "More than 6 hours",
              ].map((studyHours) => (
                <label
                  key={studyHours}
                  className="flex items-center text-gray-300 mb-1"
                >
                  <input
                    type="radio"
                    name="studyHours"
                    value={studyHours}
                    checked={formData.studyHours === studyHours}
                    onChange={handleChange}
                    className="mr-2"
                    required
                  />
                  {studyHours}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-2">
              Where do you usually study?
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Home",
                "Library",
                "Coffee Shop",
                "Study lounge",
                "School/University",
              ].map((studyArea) => (
                <label
                  key={studyArea}
                  className="flex items-center text-gray-300 mb-1"
                >
                  <input
                    type="radio"
                    name="studyArea"
                    value={studyArea}
                    checked={formData.studyArea === studyArea}
                    onChange={handleChange}
                    className="mr-2"
                    required
                  />
                  {studyArea}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-2">
              On average, how many hours of sleep do you get per night?
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Less than 2 hours",
                "2 - 3 hours",
                "4 - 5 hours",
                "6 - 7 hours",
                "More than or equal to 8 hours",
              ].map((sleepHours) => (
                <label
                  key={sleepHours}
                  className="flex items-center text-gray-300 mb-1"
                >
                  <input
                    type="radio"
                    name="sleepHours"
                    value={sleepHours}
                    checked={formData.sleepHours === sleepHours}
                    onChange={handleChange}
                    className="mr-2"
                    required
                  />
                  {sleepHours}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-2">
              What time of day do you usually prefer to study?
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Midnight (12 AM - 6 AM)",
                "Morning (6 AM - 12 NN)",
                "Afternoon (12 NN - 6 PM)",
                "Evening (6 PM - 12 AM)",
              ].map((preferredStudyTime) => (
                <label
                  key={preferredStudyTime}
                  className="flex items-center text-gray-300 mb-1"
                >
                  <input
                    type="radio"
                    name="preferredStudyTime"
                    value={preferredStudyTime}
                    checked={formData.preferredStudyTime === preferredStudyTime}
                    onChange={handleChange}
                    className="mr-2"
                    required
                  />
                  {preferredStudyTime}
                </label>
              ))}
            </div>
          </div>

          <CheckboxQuestion
            question="On which days of the week do you typically study? (Select all that apply)"
            name="studyFrequency"
            options={days}
            selectedOptions={formData.studyFrequency}
            onChange={handleChange}
          />
        </div>
      </motion.div>
      <div className="flex justify-center">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded-lg ml-auto"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default SurveyQuestionnaire;
