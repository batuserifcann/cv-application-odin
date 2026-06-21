import { useState } from "react";
import "../styles/GeneralInfo.css";

const GeneralInfo = ({ name, setName, email, setEmail, phone, setPhone }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="section">
      <h2 className="section-title">General Information</h2>
      {!isSubmitted ? (
        <>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              placeholder="+90 555 123 4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <button className="btn btn-submit" onClick={() => setIsSubmitted(true)}>
            Submit
          </button>
        </>
      ) : (
        <>
          <div className="display-group">
            <p className="display-label">Full Name</p>
            <p className="display-value">{name}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Email</p>
            <p className="display-value">{email}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Phone</p>
            <p className="display-value">{phone}</p>
          </div>
          <button className="btn btn-edit" onClick={() => setIsSubmitted(false)}>
            Edit
          </button>
        </>
      )}
    </div>
  );
};

export default GeneralInfo;
