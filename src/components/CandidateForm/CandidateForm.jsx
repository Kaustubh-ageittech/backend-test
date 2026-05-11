import "./CandidateForm.css";
import { useState } from "react";

export default function CandidateForm({ onStart }) {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    contact: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setForm({
      name: "",
      dob: "",
      email: "",
      contact: "",
    });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email) {
      alert("Please fill required fields");
      return;
    }
    onStart(form);
  };

  return (
    <div className="form-container">
      <h1 className="title">Backend Test Mock</h1>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="dob" type="date" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="contact" placeholder="Contact" onChange={handleChange} />

      <div className="btn-group">
        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
        <button className="start-btn" onClick={handleSubmit}>
          Start Test
        </button>
      </div>
    </div>
  );
}
