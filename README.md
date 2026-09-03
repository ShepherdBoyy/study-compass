<div align="center">

# Study Compass

An AI-powered web app that evaluates your study habits and gives personalized recommendations to help you build a more effective study routine.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-black?logo=flask&logoColor=white)
![scikit--learn](https://img.shields.io/badge/scikit--learn-F7931E?logo=scikitlearn&logoColor=white)

</div>

## Preview

<p align="center">
  <img src=".github/preview-progress.png" width="700"/>
</p>

<table>
  <tr>
    <td align="center"><b>Study Pattern Analysis</b></td>
    <td align="center"><b>Recommendation</b></td>
  </tr>
  <tr>
    <td><img src=".github/preview-analysis.png" width="400"/></td>
    <td><img src=".github/preview-recommendation.png" width="400"/></td>
  </tr>
</table>

## About

Study Compass is an AI-powered web application that evaluates students' study habits and 
provides personalized recommendations for improving their learning routines. After completing 
a study habit assessment, the system analyzes factors such as study hours, study environment, 
sleep duration, preferred study time, and study frequency using a trained machine learning model.

Based on this analysis, users receive an overall assessment of their study habits, tailored 
recommendations, and a suggested weekly study schedule. Users can also submit weekly progress 
reports, allowing the system to generate updated recommendations based on their improvement and 
adherence to previous suggestions. An interactive progress dashboard visualizes changes in key 
study habits over time, helping users monitor their development and build more consistent 
study routines.

Study Compass is the system built for my undergraduate thesis, *"Analysis of Student Study 
Pattern and Recommending Distraction Management Strategies using Machine Learning."* It was 
developed individually, combining machine learning, data analysis, and full-stack web 
development to explore how AI can support better study habits.

## Features

- Account creation and login
- Study habit assessment survey covering study hours, environment, sleep, preferred study time, and study frequency
- AI-generated study pattern analysis using a trained machine learning model
- Personalized recommendations and a suggested weekly study schedule
- Weekly progress reports to track adherence and improvement over time
- Updated recommendations generated based on submitted progress
- Interactive progress dashboard visualizing changes in study habits over time

> **Note:** This is a single-user local demo — assessment results and progress are stored 
> globally rather than scoped per account.

## Project Setup

This project is split into three parts, each with its own README:

- [`backend/`](backend/README.md) — Flask API with a trained machine learning model
- [`frontend/`](frontend/README.md) — React client application
- [`dataset/`](dataset/README.md) — Dataset used to train the machine learning model

See each folder's README for installation steps, project structure, and other details.

## License

This project is licensed under the [MIT License](LICENSE).