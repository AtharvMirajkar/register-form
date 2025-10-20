// Step3.jsx
import React from 'react';

const Step3 = ({ nextStep, prevStep, handleChange, values }) => (
  <div className="step-container">
    <h3>Date of Birth</h3>
    <div className="form-group">
      <label>Date</label>
      <input 
        type="date" 
        value={values.dob} 
        onChange={handleChange('dob')} 
        className="form-input"
      />
    </div>
    <div className="form-group">
      <label>Gender</label>
      <select 
        value={values.gender} 
        onChange={handleChange('gender')} 
        className="form-select"
      >
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    </div>
    <div className="button-container">
      <button onClick={prevStep} className="btn btn-secondary">PREVIOUS</button>
      <button onClick={nextStep} className="btn btn-primary">NEXT</button>
    </div>
  </div>
);

export default Step3;
