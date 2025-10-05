import React, { useState } from "react";
import QRCode from "react-qr-code";
import "./App.css";
function App() {
  const [qrcode, setQrcode] = useState("");
  const [value, setValue] = useState("");

  return (
    <div className="container">
      <div className="data">
        <input
          type="text"
          onChange={(e) => {
            setValue(e.target.value);
          }}
          value={value}
        />
        <button
          onClick={() => {
            setQrcode(value);
            setValue("");
          }}
        >
          Generate
        </button>
      </div>
      <div className="code">
        <QRCode id="QRCode" value={qrcode} size={300} bgColor="white"></QRCode>
      </div>
    </div>
  );
}

export default App;
