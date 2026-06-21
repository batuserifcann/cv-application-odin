import { useState } from "react";
import "../styles/GeneralInfo.css";

const ExperienceInfo = ({
  companyName,
  setCompanyName,
  positionTitle,
  setPositionTitle,
  responsibilities,
  setResponsibilities,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="section">
      <h2 className="section-title">Practical Experience</h2>
      {!isSubmitted ? (
        <>
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              type="text"
              id="companyName"
              placeholder="Google"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="positionTitle">Position Title</label>
            <input
              type="text"
              id="positionTitle"
              placeholder="Frontend Developer"
              value={positionTitle}
              onChange={(e) => setPositionTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="responsibilities">Main Responsibilities</label>
            <textarea
              id="responsibilities"
              placeholder="Describe your main responsibilities..."
              value={responsibilities}
              onChange={(e) => setResponsibilities(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <button className="btn btn-submit" onClick={() => setIsSubmitted(true)}>
            Submit
          </button>
        </>
      ) : (
        <>
          <div className="display-group">
            <p className="display-label">Company Name</p>
            <p className="display-value">{companyName}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Position Title</p>
            <p className="display-value">{positionTitle}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Main Responsibilities</p>
            <p className="display-value">{responsibilities}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Start Date</p>
            <p className="display-value">{startDate}</p>
          </div>
          <div className="display-group">
            <p className="display-label">End Date</p>
            <p className="display-value">{endDate}</p>
          </div>
          <button className="btn btn-edit" onClick={() => setIsSubmitted(false)}>
            Edit
          </button>
        </>
      )}
    </div>
  );
};

export default ExperienceInfo;
