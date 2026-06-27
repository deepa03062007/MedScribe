import os
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

# Set FFmpeg Path
os.environ["PATH"] += os.pathsep + r"C:\deepa\Downloads\ffmpeg-2026-06-15-git-44d082edc8-full_build\ffmpeg-2026-06-15-git-44d082edc8-full_build\bin"

# Importing your helper functions
# (Adjust the import statement if these functions live in a different file)
from transcriber import transcribe_audio, generate_summary, extract_symptoms, generate_soap

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure upload directory exists
UPLOAD_FOLDER = "uploads"
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


@app.get("/")
def home():
    return {"message": "MedScribe Running"}


@app.post("/upload-audio")
async def upload_audio(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    # Save the uploaded file
    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())
    
    print("Audio saved:", file_path)

    # Transcribe the audio
    transcript = transcribe_audio(file_path)
    print("Transcript:", transcript)

    return {
        "success": True,
        "filename": file.filename,
        "transcript": transcript
    }


@app.post("/generate-summary")
async def summary(data: dict):
    transcript = data.get("transcript", "")
    return {
        "summary": generate_summary(transcript)
    }


@app.post("/generate-symptoms")
async def symptoms(data: dict):
    transcript = data.get("transcript", "")
    return {
        "symptoms": extract_symptoms(transcript)
    }


@app.post("/generate-soap")
async def soap(data: dict):
    transcript = data.get("transcript", "")
    return {
        "soap": generate_soap(transcript)
    }