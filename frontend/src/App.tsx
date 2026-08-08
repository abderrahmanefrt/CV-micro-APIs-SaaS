import { useState } from "react";
import Register from "./components/Register";
import TestService from "./components/TestService";

function App() {
  const [apiKey, setApiKey] = useState<string | null>(null);

  return (
    <div>
      <Register onRegisterSuccess={setApiKey} />
      {apiKey && <TestService apiKey={apiKey} />}
    </div>
  );
}

export default App;