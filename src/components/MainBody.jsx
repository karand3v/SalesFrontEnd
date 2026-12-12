import React from 'react';
import "./MainBody.css";
import Form from "./Form.jsx";
const MainBody = ({ formData, onFieldChange, isListVisible, setIsListVisible , generateVouherId }) => {
  return (
    <div className={isListVisible ? `display-none` : `hero-section-form`}>
      <Form formData={formData}
        onFieldChange={onFieldChange}
        generateVouherId={generateVouherId}
        />
    </div>
  )
}

export default MainBody