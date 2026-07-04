import joblib
import os
import pandas as pd
import numpy as np

def load_model():
    base_path = os.path.join(os.path.dirname(__file__), '../models')

    scaler = joblib.load(os.path.join(base_path, 'scaler.pkl'))
    multi_output_clf = joblib.load(os.path.join(base_path, 'multi_output_tree_clf.pkl'))

    recommendation_tree_clf = joblib.load(os.path.join(base_path, 'multi_output_tree_recommendation_clf.pkl'))
    recommendation_scaler = joblib.load(os.path.join(base_path, 'recommendation_scaler.pkl'))

    return scaler, multi_output_clf, recommendation_tree_clf, recommendation_scaler
    
def make_prediction(model, data):
    # Get predictions from the model
    predictions = model.predict(data)

    # Convert predictions to a list if they are not already
    if isinstance(predictions, (pd.Series, pd.DataFrame)):
        predictions = predictions.to_numpy()

    # Convert predictions to a list of lists if they are in a numpy array
    if isinstance(predictions, np.ndarray):
        predictions = predictions.tolist()

    return predictions
