import os
import whisper
import imageio_ffmpeg


# FFmpeg setup
ffmpeg_path = imageio_ffmpeg.get_ffmpeg_exe()
os.environ["PATH"] += os.pathsep + os.path.dirname(ffmpeg_path)


# Load Whisper
model = whisper.load_model("base")


def transcribe_audio(file_path):
    try:
        result = model.transcribe(file_path)
        return result["text"]

    except Exception as e:
        return f"ERROR: {repr(e)}"



# Simple AI-style summary
def generate_summary(transcript):

    summary = (
        "Medical Summary:\n\n"
        + transcript[:500]
        + "\n\n(Note: Review by healthcare professional recommended.)"
    )

    return summary



# Extract basic information
def extract_symptoms(transcript):

    symptoms_list = [
        "fever",
        "cough",
        "headache",
        "pain",
        "cold",
        "vomiting",
        "fatigue"
    ]

    found = []

    text = transcript.lower()

    for symptom in symptoms_list:
        if symptom in text:
            found.append(symptom)

    if found:
        return ", ".join(found)

    return "No common symptoms detected"



# Generate SOAP note
def generate_soap(transcript):

    soap = f"""
SOAP NOTE

Subjective:
Patient statement:
{transcript}


Objective:
No physical examination data available.


Assessment:
Based on provided conversation, further clinical evaluation required.


Plan:
Doctor review, diagnosis confirmation, and treatment planning.
"""

    return soap