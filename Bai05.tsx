import React, { useState } from "react";
import "../stype/Bai05.css";

const UserForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (!email.includes("@")) {
      setError("⚠️ Email không hợp lệ");
      return;
    }

    const ageNumber = Number(age);
    if (isNaN(ageNumber) || ageNumber < 0) {
      setError("⚠️ Tuổi không được âm");
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setAge("");
    setError("");
    setSubmitted(false);
  };

  return (
    <div className="form-container">
      <h3 className="form-title">📝 Nhập thông tin người dùng</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Họ tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-input"
        />
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-input"
        />
        <input
          type="number"
          placeholder="Tuổi"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="form-input"
        />

        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">Gửi</button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">Xóa tất cả</button>
        </div>
      </form>

      {error && <p className="error-text">{error}</p>}

      {submitted && (
        <div className="result-box">
          <h4>Thông tin đã nhập:</h4>
          <p>Họ tên: {name}</p>
          <p>Email: {email}</p>
          <p>Tuổi: {age}</p>
        </div>
      )}
    </div>
  );
};

export default UserForm;
