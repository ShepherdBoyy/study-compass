import pandas as pd
from modules.utils import manual_mappings, recommendation_manual_mappings

def preprocess_recommendation(new_data, recommendation_scaler):
    new_df = pd.DataFrame([new_data])

    for column, mapping in recommendation_manual_mappings.items():
        if column in new_df.columns:
            new_df[column] = new_df[column].map(mapping)
        else:
            print(f"Warning: {column} is not found in the input data.")
    
    new_data_scaled = recommendation_scaler.transform(new_df)

    return new_data_scaled

def preprocess_data(new_data, scaler):

    # Convert input dictionary to DataFrame
    new_df = pd.DataFrame([new_data])
    
    # Apply manual encoding to single-value columns
    for column, mapping in manual_mappings.items():
        if column in new_df.columns:
            new_df[column] = new_df[column].map(mapping)
        else:
            print(f"Warning: {column} is not found in the input data.")

    # Scale the data using the trained scaler
    new_data_scaled = scaler.transform(new_df)

    return new_data_scaled
