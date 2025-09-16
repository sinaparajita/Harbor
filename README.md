Harbor AI Mood Tracker
Project Overview

Harbor AI Mood Tracker is an innovative mental health support application designed to help users monitor and understand their emotional wellbeing through voice and text inputs. The backend leverages cutting-edge AI technologies including Speech-to-Text, Natural Language Processing (NLP), and Large Language Models (LLMs) to provide sentiment analysis and mood tracking over time. This system encourages honest self-reflection and recovery progress tracking.



Features

Implemented Features
Speech-to-Text Conversion: Captures user's spoken input and converts it into text.
Sentiment Analysis: Analyzes the transcribed text to detect mood polarity.
Manual Mood Recording: Allows users to manually rate their mood for improved accuracy.
Mood History Tracking: Stores mood data points and provides visual charts of emotional trends.
User Authentication: Secure registration and login system to keep personalized mood history safe.
  
Planned/In-Progress Features
- Enhanced sentiment analysis models tuned for mental health contexts.
- Community features for sharing stories and feedback.
- Full integration with Google Cloud Speech-to-Text and other AI APIs.
- Frontend improvements with a React-based UI for better user experience.
- Deployment automation using Docker and cloud services.

---

Technology Stack

| Component         | Technology / Tool                |
|-------------------|--------------------------------|
| Backend API       | Python, FastAPI                 |
| Machine Learning  | Hugging Face Transformers (NLP)|
| Speech Processing | Google Cloud Speech-to-Text (planned) |
| Frontend UI       | React (planned)                 |
| Database          | SQLite (local storage)          |
| Deployment        | Docker, Google Cloud (planned) |

---

Installation and Setup

Prerequisites
- Python 3.8 or above installed
- Node.js and npm (if working with frontend)
- Git installed

Backend Setup

1. Clone this repository:


git clone https://github.com/sinaparajita/harbor-ai-mood-tracker.git
cd harbor-ai-mood-tracker/backend


2. Create and activate a virtual environment:
python -m venv venv
.\venv\Scripts\activate


3. Install required Python packages:
pip install -r requirements.txt


4. Run the backend server:
uvicorn main:app --reload

Frontend Setup
1. Navigate to the frontend folder:
cd ../frontend


2. Install dependencies:
npm install

3. Start the React development server:
npm start


Usage
- Access the backend API documentation (Swagger UI) at `http://localhost:8000/docs` once the backend server is running.
- Submit mood inputs via audio or text (depending on feature completion).
- View mood history and progress through charts (frontend planned).


