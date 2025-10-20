// Step4.jsx
import React from 'react';

const Step4 = ({ prevStep, handleChange, values, handleSubmit }) => (
  <div className="step-container">
    <h3>Login Details</h3>
    <div className="form-group">
      <label>Username</label>
      <input 
        type="text" 
        value={values.username} 
        onChange={handleChange('username')} 
        className="form-input"
      />
    </div>
    <div className="form-group">
      <label>Password</label>
      <input 
        type="password" 
        value={values.password} 
        onChange={handleChange('password')} 
        className="form-input"
      />
    </div>
    <div className="button-container">
      <button onClick={prevStep} className="btn btn-secondary">PREVIOUS</button>
      <button onClick={handleSubmit} className="btn btn-primary">SUBMIT</button>
    </div>
  </div>
);

export default Step4;
