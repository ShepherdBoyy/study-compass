from extensions import db
from werkzeug.security import generate_password_hash, check_password_hash

class AnalysisResult(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    study_pattern_rating = db.Column(db.String(100), nullable=False)
    study_hours_analysis = db.Column(db.Text, nullable=False)
    study_area_analysis = db.Column(db.Text, nullable=False)
    sleep_hours_analysis = db.Column(db.Text, nullable=False)
    study_time_analysis = db.Column(db.Text, nullable=False)
    study_frequency_analysis = db.Column(db.Text, nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "studyPatternRating": self.study_pattern_rating,
            "analyzedStudyHours": self.study_hours_analysis,
            "analyzedStudyArea": self.study_area_analysis,
            "analyzedSleepHours": self.sleep_hours_analysis,
            "analyzedStudyTime": self.study_time_analysis,
            "analyzedStudyFrequency": self.study_frequency_analysis,
        }

class RecommendationResult(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    study_hours_recommendation = db.Column(db.Text, nullable=False)
    study_area_recommendation = db.Column(db.Text, nullable=False)
    sleep_hours_recommendation = db.Column(db.Text, nullable=False)
    study_time_recommendation = db.Column(db.Text, nullable=False)
    study_frequency_recommendation = db.Column(db.Text, nullable=False)
    study_schedule_recommendation = db.Column(db.Text, nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "recommendedStudyHours": self.study_hours_recommendation,
            "recommendedStudyArea": self.study_area_recommendation,
            "recommendedSleepHours": self.sleep_hours_recommendation,
            "recommendedStudyTime": self.study_time_recommendation,
            "recommendedStudyFrequency": self.study_frequency_recommendation,
            "recommendedStudySchedule": self.study_schedule_recommendation,
        }

class Score(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    study_hours_score = db.Column(db.Integer, nullable=False)
    study_area_score = db.Column(db.Integer, nullable=False)
    sleep_hours_score = db.Column(db.Integer, nullable=False)
    study_time_score = db.Column(db.Integer, nullable=False)
    study_frequency_score = db.Column(db.Integer, nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "studyHoursScore": self.study_hours_score,
            "studyAreaScore": self.study_area_score,
            "sleepHoursScore": self.sleep_hours_score,
            "studyTimeScore": self.study_time_score,
            "studyFrequencyScore": self.study_frequency_score,
        }

class DevelopmentScore(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    development_score = db.Column(db.Integer, nullable=False)
    

    def to_json(self):
        return {
            "id": self.id,
            "developmentScore": self.development_score,
        }

class StudyDays(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    study_days = db.Column(db.Text, nullable=False)
    study_time = db.Column(db.Text, nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "studyDays": self.study_days,
            "preferredStudyTime": self.study_time
        }

# Add User model for login/signup functionality
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)  # User's full name
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(120), nullable=False)

    def set_password(self, password):
        """Set the password (hashed)."""
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        """Check if the provided password matches the hashed password."""
        return check_password_hash(self.password_hash, password)

    def to_json(self):
        return {
            "id": self.id,
            "name": self.name,
            "username": self.username,
        }
