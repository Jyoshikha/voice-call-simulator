function Report({ messages }) {
  const userTurns =
    messages.filter(
      (msg) =>
        msg.speaker === "User"
    ).length;

  const aiTurns =
    messages.filter(
      (msg) =>
        msg.speaker === "AI"
    ).length;

  const fillerWords = [
    "um",
    "uh",
    "like",
    "actually",
    "basically",
  ];

  let fillerCount = 0;

  messages.forEach((msg) => {
    if (
      msg.speaker === "User"
    ) {
      const text =
        msg.text.toLowerCase();

      fillerWords.forEach(
        (word) => {
          if (
            text.includes(word)
          ) {
            fillerCount++;
          }
        }
      );
    }
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          Call Analytics Report
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div style={cardStyle}>
            <h3>User Turns</h3>
            <h1>{userTurns}</h1>
          </div>

          <div style={cardStyle}>
            <h3>AI Turns</h3>
            <h1>{aiTurns}</h1>
          </div>

          <div style={cardStyle}>
            <h3>Total Messages</h3>
            <h1>{messages.length}</h1>
          </div>

          <div style={cardStyle}>
            <h3>Filler Words</h3>
            <h1>{fillerCount}</h1>
          </div>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "16px",
            border:
              "1px solid #334155",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            Conversation Transcript
          </h2>

          {messages.map(
            (msg, index) => (
              <div
                key={index}
                style={{
                  marginBottom:
                    "15px",
                }}
              >
                <strong>
                  {msg.speaker}
                </strong>
                <p
                  style={{
                    color:
                      "#cbd5e1",
                  }}
                >
                  {msg.text}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#1e293b",
  padding: "25px",
  borderRadius: "16px",
  border: "1px solid #334155",
  textAlign: "center",
};

export default Report;