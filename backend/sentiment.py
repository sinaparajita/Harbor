from transformers import pipeline
import speech_recognition as sr
import io
import tempfile

# Initialize sentiment analysis pipeline once
sentiment_analyzer = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")

def analyze_sentiment(audio_bytes: bytes):
    # Convert bytes to audio file on disk temporarily for speech recognition
    with tempfile.NamedTemporaryFile(suffix=".wav") as temp_audio_file:
        temp_audio_file.write(audio_bytes)
        temp_audio_file.flush()

        recognizer = sr.Recognizer()
        with sr.AudioFile(temp_audio_file.name) as source:
            audio_data = recognizer.record(source)

        # Convert audio to text using Google Web Speech API
        try:
            text = recognizer.recognize_google(audio_data)
        except sr.UnknownValueError:
            text = ""
        except sr.RequestError as e:
            raise Exception(f"Speech recognition error: {e}")

    if not text:
    # Handle no speech detected gracefully
     return "[No speech detected]", "NEUTRAL", 0.0


    # Perform sentiment analysis on transcribed text
    result = sentiment_analyzer(text)[0]
    label = result['label']
    score = round(result['score'], 4)

    return text, label, score
