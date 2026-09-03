<div align="center">

# Study Compass — Dataset

Survey dataset used to train the machine learning models behind Study Compass's study pattern analysis and recommendations.

</div>

## Overview

This dataset contains 1,000 real survey responses collected from students, gathered as part of the research for the undergraduate thesis _"Analysis of Student Study Pattern and Recommending Distraction Management Strategies using Machine Learning."_

The survey captured students' study habits, environment, sleep patterns, and distraction levels. It was used to train the scikit-learn models in the [backend](../backend/README.md) that power Study Compass's study pattern analysis and recommendation features.

- **Rows:** 1,000 individual student responses
- **Columns:** 24 survey questions covering demographics, study habits, environment, sleep, and digital distractions
- **Format:** CSV

## Column Reference

| Column                          | Description                                               |
| ------------------------------- | --------------------------------------------------------- |
| `age`                           | Respondent's age range                                    |
| `gender`                        | Respondent's gender                                       |
| `yearLevel`                     | Year level in college                                     |
| `workingStatus`                 | Whether the student is currently working                  |
| `studyHours` _(1st occurrence)_ | Hours the student currently spends studying               |
| `scheduleConsistency`           | Consistency of the student's study schedule               |
| `examReview`                    | Frequency of reviewing notes/materials for exams          |
| `dailyActivitiesBalance`        | How well the student balances study with daily activities |
| `activitiesInterfere`           | How often other activities interfere with study time      |
| `allocateTime`                  | Whether the student allocates sufficient time to study    |
| `gwa`                           | General weighted average (academic performance)           |
| `gwaSatisfaction`               | Student's satisfaction with their GWA                     |
| `academicGoals`                 | Whether the student sets academic goals                   |
| `studyArea`                     | Typical location where the student studies                |
| `environmentFocused`            | Whether the study environment is free from distractions   |
| `environmentComfortable`        | Comfort level of the study environment                    |
| `studyEnvironmentQuiet`         | Quietness of the study environment                        |
| `preferredStudyTime`            | Time of day the student prefers to study                  |
| `studyHours` _(2nd occurrence)_ | Student's recommended/ideal study hours                   |
| `consistentSleep`               | Consistency of the student's sleep schedule               |
| `wellRested`                    | Whether the student feels well-rested                     |
| `digitalDistraction`            | Frequency of digital distractions while studying          |
| `distractionTimeSpend`          | Time spent on distractions during study sessions          |
| `effectiveLimitDistractions`    | Whether the student effectively limits distractions       |

## License

This dataset is shared as part of the [Study Compass](../README.md) project and is licensed under the [MIT License](../LICENSE).

The data was collected anonymously for academic research purposes — no personally identifiable information (names, student IDs, contact details) is included.