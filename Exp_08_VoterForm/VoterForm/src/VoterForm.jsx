import { useState } from "react";

function VoterForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    father: "",
    dob: "",
    gender: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let dobDate = new Date(formData.dob);
    let today = new Date();

    let age = today.getFullYear() - dobDate.getFullYear();
    let monthDiff = today.getMonth() - dobDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
      age--;
    }

    if (age < 18) {
      alert("You must be 18+");
      return;
    }

    onSubmit(formData); 
  };

  return (
    <div className="form-container">
      <form className="voterForm" onSubmit={handleSubmit}>
        <h2>Enter Voter ID Details</h2>

        <label>Elector Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required/>

        <label>Father's Name</label>
        <input type="text" name="father" value={formData.father} onChange={handleChange} required/>

        <label>Date of Birth</label>
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} required/>

        <label>Gender</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">-- Choose Gender --</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
        </select>

        <button type="submit">Generate Voter ID</button>
      </form>
    </div>
  );
}

export default VoterForm;