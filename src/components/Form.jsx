import "./Form.css";
import DataListInput from './Form/DataListInput';
import formFieldsData from "../../formFieldsData.json"
import { useState } from "react";

const Form = ({ formData, onFieldChange, generateVouherId }) => {
  const locationOptions = formFieldsData.FormDataObject["formData-1"].map((item) => item.value);
  const orderTypeOptions = formFieldsData.FormDataObject["formData-2"].map((item) => item.value);
  
  return (
    <div className="Form-Div">
      <form className='form-data-class' onSubmit={(event) => event.preventDefault()}>
        <div className="form-section-1 first-two">
          <label htmlFor="form-date"> Date : </label>
          <input
            id="form-date"
            type="text"
            className='input-date'
            value={formData.date}
            readOnly
          />
        </div>
        <div className='form-section-1 first-two'>
          <label htmlFor="voucher-number-ip">Voucher Number : </label>
          <input
            id="voucher-number-ip"
            type="text"
            placeholder='Voucher No. *'
            className="input-form-left-section"
            value={formData.voucherNo}
            readOnly
          />

        </div>
        <div>
          <p> Room Number : </p>
          <DataListInput
            options={locationOptions}
            value={formData.location}
            onChange={(value) => onFieldChange("location", value)}
          />
        </div>
        <div>
          <p> Order type : </p>
          <DataListInput
            options={orderTypeOptions}
            value={formData.orderType}
            onChange={(value) => onFieldChange("orderType", value)}
          />
        </div>

        <textarea
          style={{ resize: "none", padding: "5px" }}
          name=""
          id=""
          placeholder='Narration'
          rows={5}
          value={formData.narration}
          onChange={(event) => onFieldChange("narration", event.target.value)}
        ></textarea>
      </form>
    </div>
  )
}

export default Form