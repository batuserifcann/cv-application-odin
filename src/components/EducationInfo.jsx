import { useState } from "react";
import "../styles/GeneralInfo.css";

const EducationInfo = ({
  schoolName,
  setSchoolName,
  studyTitle,
  setStudyTitle,
  studyDate,
  setStudyDate,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="section">
      <h2 className="section-title">Education</h2>
      {!isSubmitted ? (
        <>
          <div className="form-group">
            <label htmlFor="schoolName">School Name</label>
            <input
              type="text"
              id="schoolName"
              placeholder="Istanbul Technical University"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="studyTitle">Title of Study</label>
            <input
              type="text"
              id="studyTitle"
              placeholder="Computer Science"
              value={studyTitle}
              onChange={(e) => setStudyTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="studyDate">Date of Study</label>
            <input
              type="date"
              id="studyDate"
              value={studyDate}
              onChange={(e) => setStudyDate(e.target.value)}
            />
          </div>
          <button className="btn btn-submit" onClick={() => setIsSubmitted(true)}>
            Submit
          </button>
        </>
      ) : (
        <>
          <div className="display-group">
            <p className="display-label">School Name</p>
            <p className="display-value">{schoolName}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Title of Study</p>
            <p className="display-value">{studyTitle}</p>
          </div>
          <div className="display-group">
            <p className="display-label">Date of Study</p>
            <p className="display-value">{studyDate}</p>
          </div>
          <button className="btn btn-edit" onClick={() => setIsSubmitted(false)}>
            Edit
          </button>
        </>
      )}
    </div>
  );
};

export default EducationInfo;
