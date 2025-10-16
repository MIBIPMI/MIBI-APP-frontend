import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>💶 IBI Transfer</h1>
      <p>Sube tus documentos del IBI y paga fácilmente.</p>
      <button>Subir documento</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
