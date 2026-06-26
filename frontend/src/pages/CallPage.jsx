import { useState, useEffect, useRef } from "react";
import axios from "axios";

function CallPage({ scenario, messages, setMessages, endCall }) {
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [bars, setBars] = useState(Array(20).fill(4));
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const animFrameRef = useRef(null);
  const analyserRef = useRef(null);
  const micStreamRef = useRef(null);
  const finalTranscriptRef = useRef("");
  const lastInterimRef = useRef("");

  const sessionId = useRef(
    localStorage.getItem("sessionId") || crypto.randomUUID()
  );
  localStorage.setItem("sessionId", sessionId.current);

  // Auto-scroll on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, interimText]);

  // Welcome message on mount
  useEffect(() => {
    if (messages.length === 0) {
      const welcome = `Hello, welcome to the ${scenario.title} scenario. Please introduce yourself and tell me a little about your background.`;
      setMessages([{ speaker: "AI", text: welcome }]);
      const utt = new SpeechSynthesisUtterance(welcome);
      speechSynthesis.speak(utt);
    }
  }, []);

  const startWaveform = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const animate = () => {
        analyser.getByteFrequencyData(dataArray);
        const newBars = Array.from({ length: 20 }, (_, i) => {
          const val = dataArray[Math.floor((i / 20) * dataArray.length)] || 0;
          return Math.max(4, (val / 255) * 48);
        });
        setBars(newBars);
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animate();
    } catch {
      const animate = () => {
        setBars(Array.from({ length: 20 }, () => Math.random() * 44 + 4));
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animate();
    }
  };

  const stopWaveform = () => {
    cancelAnimationFrame(animFrameRef.current);
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    setBars(Array(20).fill(4));
  };

  const sendMessage = async () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported. Please use Google Chrome.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setInterimText("");
      finalTranscriptRef.current = "";
      lastInterimRef.current = "";
      startWaveform();
    };

    recognition.onresult = (event) => {
      console.log(event.results);
      for (let i = event.resultIndex; i < event.results.length; i++) {
        console.log(
          event.results[i][0].transcript,
          event.results[i].isFinal
        );
      }
      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }
      if (final) {
        finalTranscriptRef.current += " " + final;
        finalTranscriptRef.current = finalTranscriptRef.current.trim();
        setInterimText(finalTranscriptRef.current);
      } else {
        lastInterimRef.current = interim;
        setInterimText(interim);
      }
    };

    recognition.onend = async () => {
      stopWaveform();
      setListening(false);

      const finalText = (finalTranscriptRef.current || lastInterimRef.current).trim();
      finalTranscriptRef.current = "";
      lastInterimRef.current = "";
      setInterimText("");

      if (!finalText) return;

      setLoading(true);
      try {
        const response = await axios.post(
          "https://voice-call-simulator-2.onrender.com/chat",
          {
            scenario: scenario.title,
            message: finalText,
            session_id: sessionId.current,
          }
        );

        const aiReply = response.data.reply;

        setMessages((prev) => [
          ...prev,
          { speaker: "User", text: finalText },
          { speaker: "AI", text: aiReply },
        ]);

        const utterance = new SpeechSynthesisUtterance(aiReply);
        speechSynthesis.speak(utterance);
      } catch (err) {
        console.error(err);
        alert("Failed to connect to backend.");
      }

      setLoading(false);
    };

    recognition.onerror = (event) => {
      console.error(event);
      stopWaveform();
      setListening(false);
      setInterimText("");
      finalTranscriptRef.current = "";
      lastInterimRef.current = "";
      if (event.error !== "no-speech") {
        alert("Microphone Error: " + event.error);
      }
    };

    recognition.start();
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.statusDot(listening)} />
          <h1 style={styles.title}>{scenario.title}</h1>
        </div>

        <div style={styles.chatBox}>
          {messages.map((msg, i) => (
            <div key={i} style={styles.msgRow(msg.speaker === "User")}>
              <div style={styles.avatar(msg.speaker === "User")}>
                {msg.speaker === "User" ? "You" : "AI"}
              </div>
              <div style={styles.bubble(msg.speaker === "User")}>
                {msg.text}
              </div>
            </div>
          ))}

          {(listening || interimText) && (
            <div style={styles.msgRow(true)}>
              <div style={styles.avatar(true)}>You</div>
              <div style={{ ...styles.bubble(true), opacity: 0.65, fontStyle: "italic" }}>
                {interimText || "…"}
              </div>
            </div>
          )}

          {loading && (
            <div style={styles.msgRow(false)}>
              <div style={styles.avatar(false)}>AI</div>
              <div style={{ ...styles.bubble(false), display: "flex", gap: 6, alignItems: "center" }}>
                <span style={styles.dot(0)} />
                <span style={styles.dot(1)} />
                <span style={styles.dot(2)} />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        <div style={styles.waveformWrap}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                width: 4,
                height: h,
                borderRadius: 4,
                background: listening
                  ? `hsl(${210 + i * 3}, 80%, 65%)`
                  : "#334155",
                transition: "height 0.08s ease",
              }}
            />
          ))}
        </div>

        <p style={styles.statusText(listening, loading)}>
          {listening
            ? "🎙 Listening — speak now…"
            : loading
            ? "⏳ AI is thinking…"
            : "Press the button below to speak"}
        </p>

        <div style={styles.controls}>
          <button
            onClick={sendMessage}
            disabled={loading}
            style={styles.btnSpeak(listening, loading)}
          >
            {listening ? "⏹ Stop" : "🎙 Speak"}
          </button>

          <button onClick={endCall} style={styles.btnEnd}>
            📵 End Call
          </button>
        </div>
      </div>

      <style>{dotBounce}</style>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a 0%, #1a2744 100%)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: 780,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 4,
  },
  statusDot: (active) => ({
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: active ? "#22c55e" : "#475569",
    boxShadow: active ? "0 0 8px #22c55e" : "none",
    transition: "all 0.3s",
  }),
  title: {
    fontSize: "1.6rem",
    fontWeight: 700,
    margin: 0,
    letterSpacing: "-0.02em",
  },
  chatBox: {
    background: "#1e293b",
    border: "1px solid #2d3f57",
    borderRadius: 16,
    padding: "20px 16px",
    minHeight: 420,
    maxHeight: 520,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    scrollbarWidth: "thin",
    scrollbarColor: "#334155 transparent",
  },
  msgRow: (isUser) => ({
    display: "flex",
    flexDirection: isUser ? "row-reverse" : "row",
    alignItems: "flex-start",
    gap: 10,
  }),
  avatar: (isUser) => ({
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: isUser ? "#2563eb" : "#0f766e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 700,
    flexShrink: 0,
    letterSpacing: "0.02em",
  }),
  bubble: (isUser) => ({
    background: isUser ? "#1d4ed8" : "#1e3a5f",
    padding: "10px 14px",
    borderRadius: isUser ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
    maxWidth: "72%",
    lineHeight: 1.55,
    fontSize: "0.95rem",
    color: "#f1f5f9",
    border: isUser ? "1px solid #2563eb40" : "1px solid #1e40af30",
  }),
  dot: (i) => ({
    display: "inline-block",
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#64748b",
    animation: `dotBounce 1.2s ease-in-out ${i * 0.2}s infinite`,
  }),
  waveformWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    height: 56,
    padding: "0 12px",
  },
  statusText: (listening, loading) => ({
    textAlign: "center",
    fontSize: "0.88rem",
    color: listening ? "#22c55e" : loading ? "#94a3b8" : "#475569",
    margin: 0,
    minHeight: 20,
    transition: "color 0.3s",
  }),
  controls: {
    display: "flex",
    justifyContent: "center",
    gap: 12,
    paddingTop: 4,
  },
  btnSpeak: (listening, loading) => ({
    padding: "13px 32px",
    border: "none",
    borderRadius: 12,
    background: listening ? "#16a34a" : loading ? "#334155" : "#2563eb",
    color: "white",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: loading ? "not-allowed" : "pointer",
    boxShadow: listening ? "0 0 18px #16a34a55" : "0 2px 12px #2563eb44",
    transition: "all 0.25s",
    letterSpacing: "0.01em",
  }),
  btnEnd: {
    padding: "13px 28px",
    border: "1px solid #dc262644",
    borderRadius: 12,
    background: "#1e293b",
    color: "#f87171",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.25s",
    letterSpacing: "0.01em",
  },
};

const dotBounce = `
@keyframes dotBounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
  40%           { transform: translateY(-6px); opacity: 1; }
}
`;

export default CallPage;
