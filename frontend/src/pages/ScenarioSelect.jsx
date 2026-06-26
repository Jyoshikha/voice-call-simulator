import { useState } from "react";

const scenarios = [
  {
    title: "Technical Interview",
    description: "Practice coding discussions, system design questions, and technical deep-dives with a senior engineer AI.",
    tag: "Engineering",
  },
  {
    title: "Recruiter Screening",
    description: "Nail your first impression — cover your background, motivations, and fit with confidence.",
    tag: "HR Round",
  },
  {
    title: "Customer Support",
    description: "Handle tricky customer queries, de-escalate frustration, and practice professional responses under pressure.",
    tag: "Service",
  },
  {
    title: "Manager Feedback",
    description: "Simulate performance reviews, navigate constructive criticism, and practise workplace conversations.",
    tag: "Leadership",
  },
  {
    title: "Sales Pitch",
    description: "Present your product, handle objections, and close deals in a realistic buyer conversation.",
    tag: "Sales",
  },
  {
    title: "Conflict Resolution",
    description: "Work through team disagreements, misaligned expectations, and difficult interpersonal dynamics.",
    tag: "Soft Skills",
  },
];

function ScenarioCard({ scenario, onSelect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onSelect(scenario)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#1e3a5f" : "#1e293b",
        border: hovered ? "1px solid #3b82f6" : "1px solid #2d3f57",
        borderRadius: 18,
        padding: "28px 24px",
        cursor: "pointer",
        transition: "all 0.22s ease",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered ? "0 8px 32px #3b82f620" : "0 2px 8px #00000030",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow accent on hover */}
      {hovered && (
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: 2,
          background: "linear-gradient(90deg, #3b82f6, #818cf8)",
          borderRadius: "18px 18px 0 0",
        }} />
      )}

      {/* Tag */}
      <span style={{
        display: "inline-block",
        alignSelf: "flex-start",
        fontSize: "0.7rem",
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#60a5fa",
        background: "#1d4ed820",
        border: "1px solid #3b82f630",
        borderRadius: 6,
        padding: "3px 8px",
      }}>
        {scenario.tag}
      </span>

      {/* Icon + Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: "2rem", lineHeight: 1 }}>{scenario.icon}</span>
        <h2 style={{
          margin: 0,
          fontSize: "1.15rem",
          fontWeight: 700,
          color: "#f1f5f9",
          letterSpacing: "-0.01em",
        }}>
          {scenario.title}
        </h2>
      </div>

      {/* Description */}
      <p style={{
        margin: 0,
        fontSize: "0.88rem",
        color: "#94a3b8",
        lineHeight: 1.6,
        flexGrow: 1,
      }}>
        {scenario.description}
      </p>

      {/* CTA */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: "0.85rem",
        fontWeight: 600,
        color: hovered ? "#60a5fa" : "#475569",
        transition: "color 0.2s",
        marginTop: 4,
      }}>
        Start practice
        <span style={{
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "transform 0.2s",
          display: "inline-block",
        }}>→</span>
      </div>
    </div>
  );
}

function ScenarioSelect({ onSelect }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1a2744 100%)",
      color: "white",
      padding: "48px 32px",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#1d4ed820",
            border: "1px solid #3b82f630",
            borderRadius: 999,
            padding: "6px 16px",
            fontSize: "0.78rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: "#60a5fa",
            textTransform: "uppercase",
            marginBottom: 20,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
            AI Voice Simulator
          </div>

          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3.4rem)",
            fontWeight: 800,
            margin: "0 0 14px",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            background: "linear-gradient(135deg, #f1f5f9 40%, #94a3b8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Choose your scenario
          </h1>

          <p style={{
            color: "#64748b",
            fontSize: "1.05rem",
            margin: 0,
            maxWidth: 480,
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.6,
          }}>
            Pick a real-world conversation to practise. The AI adapts to your role and pushes back naturally.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 20,
        }}>
          {scenarios.map((s) => (
            <ScenarioCard key={s.title} scenario={s} onSelect={onSelect} />
          ))}
        </div>

        {/* Footer hint */}
        <p style={{
          textAlign: "center",
          color: "#334155",
          fontSize: "0.8rem",
          marginTop: 40,
        }}>
          Requires microphone access · Works best in Google Chrome
        </p>
      </div>
    </div>
  );
}

export default ScenarioSelect;