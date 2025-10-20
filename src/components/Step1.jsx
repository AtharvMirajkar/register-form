// Step1.jsx
import React from 'react';

const Step1 = ({ nextStep, handleChange, values }) => (
  <div className="step-container">
    <h3>Basic Info:</h3>
    <div className="form-group">
      <label>First Name</label>
      <input 
        type="text" 
        value={values.firstName} 
        onChange={handleChange('firstName')} 
        className="form-input"
      />
    </div>
    <div className="form-group">
      <label>Last Name</label>
      <input 
        type="text" 
        value={values.lastName} 
        onChange={handleChange('lastName')} 
        className="form-input"
      />
    </div>
    <div className="button-container">
      <button onClick={nextStep} className="btn btn-primary">NEXT</button>
    </div>
  </div>
);

export default Step1;
