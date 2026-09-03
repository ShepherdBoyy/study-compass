<div align="center">

# Study Compass — Backend

Flask API serving trained machine learning models that analyze study habits and generate personalized recommendations.

</div>

## Tech Stack

| Technology        | Purpose                                                | Version |
| ----------------- | ------------------------------------------------------ | ------- |
| Python            | Runtime language                                       | —       |
| Flask             | Web framework / REST API                               | 3.1.3   |
| Flask-SQLAlchemy  | ORM for the SQLite database                            | 3.1.1   |
| SQLite            | Database (stores users, results, and progress history) | —       |
| scikit-learn      | Machine learning models (decision tree classifiers)    | 1.6.1   |
| pandas            | Data preprocessing before prediction                   | 2.3.3   |
| joblib            | Loading pre-trained model files (`.pkl`)               | 1.5.3   |
| Werkzeug Security | Password hashing                                       | 3.1.8   |

## Installation

1. Navigate into the backend directory

```bash
   cd backend
```

2. Create and activate a virtual environment

   On macOS/Linux:

```bash
   python3 -m venv venv
   source venv/bin/activate
```

On Windows:

```bash
   python -m venv venv
   venv\Scripts\activate
```

3. Install dependencies

```bash
   pip install -r requirements.txt
```

4. Run the Flask server

```bash
   python app.py
```

5. The API will be running at `http://127.0.0.1:5000`

> A SQLite database (`study_compass.db`) is created automatically on first run — no manual
> database setup required.

## Project Structure

```
backend/
├── models/
│   ├── multi_output_tree_clf.pkl
│   ├── multi_output_tree_recommendation_clf.pkl
│   ├── scaler.pkl
│   └── recommendation_scaler.pkl
├── modules/
│   ├── model.py
│   ├── preprocessing.py
│   └── utils.py
├── app.py
├── models.py
├── extensions.py
└── requirements.txt
```

## API Overview

### Authentication

| Method | Endpoint  | Description                       |
| ------ | --------- | --------------------------------- |
| POST   | `/signup` | Create a new user account         |
| POST   | `/login`  | Log in with username and password |

### Prediction (Study Pattern Analysis)

**POST** `/prediction` — Submit assessment data and generate an AI-based study pattern analysis

**Request body:**

```json
{
  "studyHours": "3-4",
  "studyArea": "Quiet room",
  "sleepHours": "7-8",
  "preferredStudyTime": "Evening",
  "studyFrequency": ["Monday", "Wednesday", "Friday"],
  "developmentScore": 0
}
```

| Method | Endpoint      | Description                                                    |
| ------ | ------------- | -------------------------------------------------------------- |
| GET    | `/prediction` | Get the latest analysis, recommendation, and study days result |
| DELETE | `/prediction` | Delete all stored prediction, recommendation, and score data   |

### Recommendation & Progress

**POST** `/recommendation` — Submit a weekly progress report and generate updated recommendations

**Request body:**

```json
{
  "recommendedStudyHours": "3-4",
  "recommendedStudyArea": "Quiet room",
  "recommendedSleepHours": "7-8",
  "recommendedStudyTime": "Evening",
  "recommendedStudyFrequency": "Monday, Wednesday, Friday",
  "preferredStudyTime": "Evening",
  "studyDays": ["Monday", "Wednesday"],
  "developmentScore": 5
}
```

| Method | Endpoint          | Description                                                                |
| ------ | ----------------- | -------------------------------------------------------------------------- |
| GET    | `/recommendation` | Get the latest recommendation, scores, study days, and progression history |
| DELETE | `/clear_scores`   | Delete all stored score entries                                            |

## License

This project is licensed under the [MIT License](../LICENSE).