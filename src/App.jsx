import { useState } from "react";
import ComponentA from "./ComponentA";
import ComponentB from "./ComponentB";
import "./App.css";

function App() {
  const [status, setStatus] = useState(false);

  return (
    <div className="container">
      <button onClick={() => setStatus(!status)}>
        Toggle Status
      </button>

      {status ? <ComponentA /> : <ComponentB />}
    </div>
  );
}

export default App;
