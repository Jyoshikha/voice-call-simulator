import { useState } from "react";
import ScenarioSelect from "./pages/ScenarioSelect";
import CallPage from "./pages/CallPage";
import Report from "./pages/Report";

function App() {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [messages, setMessages] = useState([]);
  const [callEnded, setCallEnded] = useState(false);

  if (!selectedScenario) {
    return (
      <ScenarioSelect
        onSelect={setSelectedScenario}
      />
    );
  }

  if (callEnded) {
    return (
      <Report
        messages={messages}
      />
    );
  }

  return (
    <CallPage
      scenario={selectedScenario}
      messages={messages}
      setMessages={setMessages}
      endCall={() => setCallEnded(true)}
    />
  );
}

export default App;