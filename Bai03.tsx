import React from "react";
import "../style/Bai03.css";

const Bai3: React.FC = () => {
  return (
    <div className="button-wrapper">
      <button className="btn btn-primary">Primary</button>
      <button className="btn btn-secondary">Secondary</button>
      <button className="btn btn-success">Success</button>
      <button className="btn btn-warning">Warning</button>
      <button className="btn btn-danger">Danger</button>
      <button className="btn btn-info">Info</button>
      <button className="btn btn-light">Light</button>
      <button className="btn btn-dark">Dark</button>
      <a href="#" className="btn btn-link">Link</a>
    </div>
  );
};

export default Bai3;
