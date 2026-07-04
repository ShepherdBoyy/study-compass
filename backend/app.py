from extensions import app, db
from flask import request, jsonify
from werkzeug.security import check_password_hash
from sqlalchemy.exc import IntegrityError

from models import AnalysisResult, RecommendationResult, Score, DevelopmentScore, StudyDays, User
from modules.model import load_model, make_prediction
from modules.preprocessing import preprocess_data, preprocess_recommendation
from modules.utils import map_predictions_to_actual_values, map_recommendation_to_actual_values

scaler, multi_output_clf, recommendation_tree_clf, recommendation_scaler = load_model()


# ================= ROUTES =================

# Get Prediction Result
@app.route("/prediction", methods=["GET"])
def get_prediction_results():
    try:
        latest_analysis_result = AnalysisResult.query.order_by(AnalysisResult.id.desc()).first()
        latest_recommendation_result = RecommendationResult.query.order_by(RecommendationResult.id.desc()).first()
        latest_study_days = StudyDays.query.order_by(StudyDays.id.desc()).first()

        if latest_analysis_result and latest_recommendation_result and latest_study_days:
            return jsonify({
                'analysis': latest_analysis_result.to_json(),
                'recommendation': latest_recommendation_result.to_json(),
                'studyDays': latest_study_days.to_json(),
            })
        else:
            return jsonify({'message': 'No prediction results found.'}), 404

    except Exception as e:
        db.session.rollback()
        return jsonify({'errors': str(e)}), 500


# Create Prediction
@app.route("/prediction", methods=["POST"])
def create_prediction():
    try:
        data = request.json

        development_score = data.get('developmentScore')

        if development_score is None:
            return jsonify({'errors': 'developmentScore is required and cannot be null'}), 400

        new_development_score = DevelopmentScore(development_score=development_score)
        db.session.add(new_development_score)
        db.session.commit()

        data.pop('developmentScore', None)

        flattened_data = flatten_nested_data(data)

        study_days = flattened_data.get('studyFrequency')
        preferred_study_time = flattened_data.get('preferredStudyTime')

        if study_days and preferred_study_time:
            new_study_days = StudyDays(
                study_days=study_days,
                study_time=preferred_study_time
            )
            db.session.add(new_study_days)
            db.session.commit()

        processed_data = preprocess_data(flattened_data, scaler)

        prediction = make_prediction(multi_output_clf, processed_data)

        decoded_prediction = map_predictions_to_actual_values(prediction)

        save_predictions_to_db(decoded_prediction)

        return jsonify({"message": "Prediction stored successfully"}), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'errors': str(e)}), 500


@app.route("/recommendation", methods=["GET"])
def get_recommendation():
    try:
        latest_recommendation_result = RecommendationResult.query.order_by(RecommendationResult.id.desc()).first()
        latest_study_days = StudyDays.query.order_by(StudyDays.id.desc()).first()

        latest_two_development_scores = DevelopmentScore.query.order_by(DevelopmentScore.id.desc()).limit(2).all()

        latest_two_scores = Score.query.order_by(Score.id.desc()).limit(2).all()

        all_scores = Score.query.order_by(Score.id.asc()).all()

        if len(latest_two_development_scores) >= 2:
            latest_development_score_result = latest_two_development_scores[0]
            previous_development_score_result = latest_two_development_scores[1]
        elif len(latest_two_development_scores) == 1:
            latest_development_score_result = latest_two_development_scores[0]
            previous_development_score_result = None
        else:
            latest_development_score_result = None
            previous_development_score_result = None

        if len(latest_two_scores) >= 2:
            latest_score_result = latest_two_scores[0]
            previous_score_result = latest_two_scores[1]
        elif len(latest_two_scores) == 1:
            latest_score_result = latest_two_scores[0]
            previous_score_result = None
        else:
            latest_score_result = None
            previous_score_result = None

        response_data = {}

        if latest_recommendation_result:
            response_data['recommendation'] = latest_recommendation_result.to_json()

        response_data['scores'] = {
            'latest': latest_score_result.to_json() if latest_score_result else None,
            'previous': previous_score_result.to_json() if previous_score_result else None
        }

        if latest_study_days:
            response_data['studyDays'] = latest_study_days.to_json()

        response_data['developmentScores'] = {
            'latest': latest_development_score_result.to_json() if latest_development_score_result else None,
            'previous': previous_development_score_result.to_json() if previous_development_score_result else None
        }

        response_data['progression'] = [score.to_json() for score in all_scores] if all_scores else []

        if response_data:
            return jsonify(response_data)
        else:
            return jsonify({'message': 'No prediction results found.'}), 404

    except Exception as e:
        try:
            db.session.rollback()
        except:
            pass

        return jsonify({'errors': str(e)}), 500


@app.route("/recommendation", methods=["POST"])
def create_recommendation():
    try:
        data = request.json
        print(data)

        new_development_score_value = data.get('developmentScore')

        if new_development_score_value is None:
            return jsonify({'errors': 'developmentScore is required and cannot be null'}), 400

        latest_development_score = DevelopmentScore.query.order_by(DevelopmentScore.id.desc()).first()

        if latest_development_score:
            combined_development_score = latest_development_score.development_score + float(new_development_score_value)
        else:
            combined_development_score = float(new_development_score_value)

        new_development_score = DevelopmentScore(development_score=combined_development_score)
        db.session.add(new_development_score)
        db.session.commit()

        data.pop('developmentScore', None)

        flattened_data = flatten_nested_recommendation_data(data)

        study_days = flattened_data.get('studyDays')
        preferred_study_time = flattened_data.get('preferredStudyTime')

        if study_days and preferred_study_time:
            new_study_days = StudyDays(
                study_days=study_days,
                study_time=preferred_study_time
            )
            db.session.add(new_study_days)
            db.session.commit()

        preprocess_data_result = preprocess_recommendation(flattened_data, recommendation_scaler)

        prediction = make_prediction(recommendation_tree_clf, preprocess_data_result)

        decoded_recommendation = map_recommendation_to_actual_values(prediction)

        save_recommendations_to_db(decoded_recommendation)

        return jsonify({"message": "Recommendation, development score, and progression stored successfully"}), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'errors': str(e)}), 500


@app.route('/clear_scores', methods=['DELETE'])
def clear_scores():
    try:
        Score.query.delete()
        db.session.commit()
        return jsonify({"message": "All scores deleted successfully"}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@app.route("/signup", methods=["POST"])
def signup():
    try:
        data = request.json

        name = data.get("name")
        username = data.get("username")
        password = data.get("password")

        if not name or not username or not password:
            return jsonify({"error": "Name, username, and password are required."}), 400

        existing_user = User.query.filter_by(username=username).first()
        if existing_user:
            return jsonify({"error": "Username already exists."}), 400

        new_user = User(name=name, username=username)
        new_user.set_password(password)

        db.session.add(new_user)
        db.session.commit()

        return jsonify({"message": "User created successfully!"}), 201

    except IntegrityError:
        db.session.rollback()
        return jsonify({"error": "There was a problem creating the user. Please try again."}), 500
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.json

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return jsonify({"error": "Username and password are required."}), 400

        user = User.query.filter_by(username=username).first()

        if user and user.check_password(password):
            return jsonify({"message": "Login successful!"}), 200
        else:
            return jsonify({"error": "Invalid username or password."}), 401

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/prediction", methods=["DELETE"])
def delete_all_prediction_results():
    try:
        num_deleted_analysis = AnalysisResult.query.delete()
        num_deleted_recommendation = RecommendationResult.query.delete()
        num_deleted_study_days = StudyDays.query.delete()
        num_deleted_score = Score.query.delete()

        latest_two_development_scores = DevelopmentScore.query.order_by(DevelopmentScore.id.desc()).limit(2).all()

        num_deleted_development_scores = 0

        if latest_two_development_scores:
            for development_score in latest_two_development_scores:
                db.session.delete(development_score)
                num_deleted_development_scores += 1

        db.session.commit()

        return jsonify({
            'message': (
                f'{num_deleted_analysis} AnalysisResult entries, '
                f'{num_deleted_recommendation} RecommendationResult entries, '
                f'{num_deleted_study_days} StudyDays, '
                f'{num_deleted_score} Score, and '
                f'{num_deleted_development_scores} DevelopmentScore entries deleted successfully.'
            )
        }), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


# ================= HELPER FUNCTIONS =================

def save_predictions_to_db(decoded_prediction):
    if not isinstance(decoded_prediction, dict):
        raise ValueError("decoded_prediction must be a dictionary")

    analysis_result = AnalysisResult(
        study_pattern_rating=decoded_prediction.get('study_pattern_rating', 'Unknown'),
        study_hours_analysis=decoded_prediction.get('study_hours', {}).get('analysis', 'Unknown'),
        study_area_analysis=decoded_prediction.get('study_area', {}).get('analysis', 'Unknown'),
        sleep_hours_analysis=decoded_prediction.get('sleep_hours', {}).get('analysis', 'Unknown'),
        study_time_analysis=decoded_prediction.get('study_time', {}).get('analysis', 'Unknown'),
        study_frequency_analysis=decoded_prediction.get('study_frequency', {}).get('analysis', 'Unknown')
    )

    recommendation_result = RecommendationResult(
        study_hours_recommendation=decoded_prediction.get('study_hours', {}).get('recommendation', 'Unknown'),
        study_area_recommendation=decoded_prediction.get('study_area', {}).get('recommendation', 'Unknown'),
        sleep_hours_recommendation=decoded_prediction.get('sleep_hours', {}).get('recommendation', 'Unknown'),
        study_time_recommendation=decoded_prediction.get('study_time', {}).get('recommendation', 'Unknown'),
        study_frequency_recommendation=decoded_prediction.get('study_frequency', {}).get('recommendation', 'Unknown'),
        study_schedule_recommendation=decoded_prediction.get('study_schedule', 'Unknown'),
    )

    db.session.add(analysis_result)
    db.session.add(recommendation_result)
    db.session.commit()


def save_recommendations_to_db(decoded_recommendation):
    recommendation_result = RecommendationResult(
        study_hours_recommendation=decoded_recommendation.get('next_recommended_study_hours', 'Unknown'),
        study_area_recommendation=decoded_recommendation.get('next_recommended_study_area', 'Unknown'),
        sleep_hours_recommendation=decoded_recommendation.get('next_recommended_sleep_hours', 'Unknown'),
        study_time_recommendation=decoded_recommendation.get('next_recommended_study_time', 'Unknown'),
        study_frequency_recommendation=decoded_recommendation.get('next_recommended_study_frequency', 'Unknown'),
        study_schedule_recommendation=decoded_recommendation.get('next_recommended_study_schedule', 'Unknown'),
    )

    score_result = Score(
        study_hours_score=decoded_recommendation.get('study_hours_score', 'Unknown'),
        study_area_score=decoded_recommendation.get('study_area_score', 'Unknown'),
        sleep_hours_score=decoded_recommendation.get('sleep_hours_score', 'Unknown'),
        study_time_score=decoded_recommendation.get('study_time_score', 'Unknown'),
        study_frequency_score=decoded_recommendation.get('study_frequency_score', 'Unknown')
    )

    db.session.add(recommendation_result)
    db.session.add(score_result)
    db.session.commit()


def flatten_nested_data(data):
    """Flattens JSON data into a single-level dictionary,
    converting lists to comma-separated strings where applicable."""
    flattened_data = {}
    multi_value_columns = ['studyFrequency']

    for key, value in data.items():
        if isinstance(value, list) and key in multi_value_columns:
            flattened_data[key] = ', '.join(value)
        else:
            flattened_data[key] = value

    return flattened_data


def flatten_nested_recommendation_data(data):
    """Flattens JSON data into a single-level dictionary,
    converting lists to comma-separated strings where applicable."""
    flattened_data = {}
    multi_value_columns = ['studyDays']

    for key, value in data.items():
        if isinstance(value, list) and key in multi_value_columns:
            flattened_data[key] = ', '.join(value)
        else:
            flattened_data[key] = value

    return flattened_data


# ================= APP STARTUP =================

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)