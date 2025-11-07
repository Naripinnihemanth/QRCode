import React, { useState } from "react";
import QRCode from "react-qr-code";
import "./QRcode.css";
function QRcode() {
  const [qrcode, setQrcode] = useState("");
  const [title, setTitle] = useState("");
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
          placeholder="Enter URL"
        />
        <button
          onClick={() => {
            setQrcode(value);
            setTitle(value);
            setValue("");
          }}
        >
          Generate
        </button>
      </div>
      <div className="code">
        <QRCode
          id="QRCode"
          value={qrcode}
          size={300}
          bgColor="white"
          level="H"
          title={title}
        ></QRCode>
      </div>
    </div>
  );
}

export default QRcode;
