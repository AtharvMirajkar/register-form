// SignupForm.jsx
import React, { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";

const SignupForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "Male",
    username: "",
    password: "",
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleChange = (input) => (e) => {
    setFormData({ ...formData, [input]: e.target.value });
  };

  const handleSubmit = () => {
    alert(JSON.stringify(formData, null, 2));
  };

  const steps = {
    1: (
      <Step1
        nextStep={nextStep}
        handleChange={handleChange}
        values={formData}
      />
    ),
    2: (
      <Step2
        nextStep={nextStep}
        prevStep={prevStep}
        handleChange={handleChange}
        values={formData}
      />
    ),
    3: (
      <Step3
        nextStep={nextStep}
        prevStep={prevStep}
        handleChange={handleChange}
        values={formData}
      />
    ),
    4: (
      <Step4
        prevStep={prevStep}
        handleChange={handleChange}
        values={formData}
        handleSubmit={handleSubmit}
      />
    ),
  };

  return (
    <div className="form-container">
      <h2>Signup Form</h2>
      <Progress step={step} />
      {steps[step]}
    </div>
  );
};

const Progress = ({ step }) => {
  const steps = ["Name", "Contact", "Birth", "Submit"];

  return (
    <div className="progress-container">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < step;
        const isCurrent = stepNumber === step;

        return (
          <div key={label} className="progress-step">
            <div
              className={`step-circle ${
                isCompleted ? "completed" : isCurrent ? "current" : "pending"
              }`}
            >
              {isCompleted ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                    fill="white"
                  />
                </svg>
              ) : (
                <span>{stepNumber}</span>
              )}
            </div>
            <span className="step-label">{label}</span>
            {index < steps.length - 1 && (
              <div
                className={`step-connector ${
                  stepNumber < step ? "completed" : ""
                }`}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SignupForm;
