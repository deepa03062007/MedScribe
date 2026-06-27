import { useState } from "react";
import axios from "axios";



import bannerImg3 from "./assets/image-dr_1124848-132505.png";


function App() {
  const [file, setFile] = useState<File | null>(null);
  const [transcript, setTranscript] = useState("");
  const [summary, setSummary] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [soap, setSoap] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("upload");



  const uploadAudio = async () => {
    if (!file) {
      alert("Please select an audio file");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        "http://127.0.0.1:8000/upload-audio",
        formData
      );

      setTranscript(response.data.transcript || "");
      setActiveSection("transcript"); 
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const copyTranscript = () => {
    navigator.clipboard.writeText(transcript);
    alert("Transcript copied!");
  };

  const clearTranscript = () => {
    setTranscript("");
    setSummary("");
    setSymptoms("");
    setSoap("");
  };

  const generateSummary = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/generate-summary",
        { transcript }
      );
      setSummary(response.data.summary);
      setActiveSection("summary");
    } catch (error) {
      console.error(error);
      alert("Summary generation failed");
    }
  };

  const generateSymptoms = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/generate-symptoms", // Fixed likely typo here
        { transcript }
      );
      setSymptoms(response.data.symptoms);
      setActiveSection("symptoms");
    } catch (error) {
      console.error(error);
      alert("Symptoms extraction failed");
    }
  };

  const generateSOAP = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/generate-soap", // Fixed space in URL string
        { transcript }
      );
      setSoap(response.data.soap);
      setActiveSection("soap");
    } catch (error) {
      console.error(error);
      alert("SOAP generation failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1>🏥 MedScribe</h1>
        <p>AI Clinical Documentation Assistant</p>
      </div>
      
      
      <div>
          <img
            src={bannerImg3}
            alt="Banner 3"
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "12px",
            }}
      
          />
        </div>
      
      

      {/* Navigation Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <div style={{...cardStyle, border: activeSection === "upload" ? "2px solid #3b82f6" : "none"}} onClick={() => setActiveSection("upload")}>
          📤 Upload Audio
        </div>
        <div style={{...cardStyle, border: activeSection === "transcript" ? "2px solid #3b82f6" : "none"}} onClick={() => setActiveSection("transcript")}>
          📄 Transcript
        </div>
        <div style={{...cardStyle, border: activeSection === "summary" ? "2px solid #3b82f6" : "none"}} onClick={() => setActiveSection("summary")}>
          📝 Summary
        </div>
        <div style={{...cardStyle, border: activeSection === "symptoms" ? "2px solid #3b82f6" : "none"}} onClick={() => setActiveSection("symptoms")}>
          🧬 Symptoms
        </div>
        <div style={{...cardStyle, border: activeSection === "soap" ? "2px solid #3b82f6" : "none"}} onClick={() => setActiveSection("soap")}>
          📋 SOAP Notes
        </div>
      </div>

      {/* Dynamic Content Views */}
      <div style={{ marginTop: "30px" }}>
        {activeSection === "upload" && (
          <div style={sectionStyle}>
            <h2>📤 Upload Audio</h2>
            <input
              type="file"
              accept="audio/*"
              style={{ display: 'block', marginBottom: '15px' }}
              onChange={(e) => {
                if (e.target.files?.length) {
                  setFile(e.target.files[0]);
                }
              }}
            />
            <button style={buttonStyle} onClick={uploadAudio}>
              Upload Audio
            </button>
            {loading && <p style={{ marginTop: "10px", color: "#3b82f6" }}>⏳ Transcribing Audio...</p>}
          </div>
        )}

        {activeSection === "transcript" && (
          <div style={sectionStyle}>
            <h2>📄 Transcript</h2>
            <textarea
              value={transcript}
              readOnly
              rows={10}
              style={textareaStyle}
              placeholder="Your transcribed audio text will appear here..."
            />
            <div style={{ marginTop: "15px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button style={buttonStyle} onClick={copyTranscript}>Copy Transcript</button>
              <button style={{...buttonStyle, background: "#ef4444"}} onClick={clearTranscript}>Clear All</button>
              <button style={actionButtonStyle} onClick={generateSummary}>Generate Summary</button>
              <button style={actionButtonStyle} onClick={generateSymptoms}>Extract Symptoms</button>
              <button style={actionButtonStyle} onClick={generateSOAP}>Generate SOAP Note</button>
            </div>
          </div>
        )}

        {activeSection === "summary" && (
          <div style={sectionStyle}>
            <h2>📝 Medical Summary</h2>
            <textarea
              value={summary}
              readOnly
              rows={10}
              style={textareaStyle}
              placeholder="No summary generated yet. Go to the Transcript tab to generate."
            />
          </div>
        )}

        {activeSection === "symptoms" && (
          <div style={sectionStyle}>
            <h2>🧬 Symptoms</h2>
            <textarea
              value={symptoms}
              readOnly
              rows={10}
              style={textareaStyle}
              placeholder="No symptoms extracted yet. Go to the Transcript tab to generate."
            />
          </div>
        )}

        {activeSection === "soap" && (
          <div style={sectionStyle}>
            <h2>📋 SOAP Notes</h2>
            <textarea
              value={soap}
              readOnly
              rows={10}
              style={textareaStyle}
              placeholder="No SOAP notes generated yet. Go to the Transcript tab to generate."
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Styles
const cardStyle = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center" as const,
  fontSize: "18px",
  fontWeight: "bold" as const,
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const sectionStyle = {
  background: "#1e293b",
  padding: "25px",
  borderRadius: "12px",
  marginBottom: "20px",
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  background: "#0f172a",
  color: "#f8fafc",
  border: "1px solid #334155",
  fontFamily: "monospace",
  fontSize: "14px",
  boxSizing: "border-box" as const,
};

const buttonStyle = {
  padding: "10px 16px",
  borderRadius: "6px",
  border: "none",
  background: "#2563eb",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const actionButtonStyle = {
  ...buttonStyle,
  background: "#059669",
};

            

          
        
  
        
  
            


export default App;