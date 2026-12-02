import React from 'react';
import "./MainBody.css";
import Form from "./Form.jsx";
const MainBody = ({ formData, onFieldChange }) => {
  return (
    <div className='hero-section-form'>
        <Form formData={formData} onFieldChange={onFieldChange} />
    </div>
  )
}

export default MainBody