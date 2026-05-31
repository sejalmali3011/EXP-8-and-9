import React from 'react'
import profileImg from "./assets/image.png";  // adjust path if needed
function VoterCard({ data }) {
  return (
    <div className="main_container">

      <div className="header">
        <h3>भारत निर्वाचन आयोग</h3>
        <h4>ELECTION COMMISSION OF INDIA</h4>
      </div>

      <div className="card-body">

        <div className="left">
          <p><b>Name:</b> {data.name}</p>
          <p><b>Father:</b> {data.father}</p>
          <p><b>DOB:</b> {data.dob}</p>
          <p><b>Gender:</b> {data.gender} / {data.gender === "Female" ? "स्त्री" : "पुरुष"}</p>
          <p> </p>
        </div>

        <div className="right">
          <img src={profileImg} alt="profile" />

        </div>

      </div>

    </div>
  );
}

export default VoterCard;