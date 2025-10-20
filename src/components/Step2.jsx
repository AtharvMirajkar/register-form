// Step2.jsx
import React from 'react';

const Step2 = ({ nextStep, prevStep, handleChange, values }) => (
  <div className="step-container">
    <h3>Contact Info</h3>
    <div className="form-group">
      <label>Email Address</label>
      <input 
        type="email" 
        value={values.email} 
        onChange={handleChange('email')} 
        className="form-input"
      />
    </div>
    <div className="form-group">
      <label>Phone Number</label>
      <input 
        type="text" 
        value={values.phone} 
        onChange={handleChange('phone')} 
        className="form-input"
      />
    </div>
    <div className="button-container">
      <button onClick={prevStep} className="btn btn-secondary">PREVIOUS</button>
      <button onClick={nextStep} className="btn btn-primary">NEXT</button>
    </div>
  </div>
);

export default Step2;
