import "./Form.css";
import DataListInput from './Form/DataListInput';
import formFieldsData from "../../formFieldsData.json"
import { useState } from "react";

const Form = ({ formData, onFieldChange , generateVouherId }) => {
  const locationOptions = formFieldsData.FormDataObject["formData-1"].map((item) => item.value);
  const orderTypeOptions = formFieldsData.FormDataObject["formData-2"].map((item) => item.value);

  return ( 
    <div className="Form-Div">
      <form className='form-data-class' onSubmit={(event) => event.preventDefault()}>
        <div className="form-section-1">
          <input 
            type="text" 
            placeholder='User ID (GUID)*' 
            aria-label="User ID (GUID)"
            className="input-form-left-section userID" 
            value={formData.userId}
            onChange={(event) => onFieldChange("userId", event.target.value)}
            readOnly
          />
          <input 
            type="text" 
            className='input-date' 
            value={formData.date}
            readOnly
          />
        </div>
        <div className='form-section-1'>
          <input 
            type="text" 
            placeholder='Voucher No. *' 
            className="input-form-left-section" 
            value={formData.voucherNo}
            // onChange={(event) => onFieldChange("voucherNo", event.target.value)}
            readOnly
          />
          <DataListInput
            options={locationOptions}
            value={formData.location}
            onChange={(value) => onFieldChange("location", value)}
          />
        </div>
        <DataListInput
          options={orderTypeOptions}
          value={formData.orderType}
          onChange={(value) => onFieldChange("orderType", value)}
        />
        {/* <DataListInput />
        <DataListInput />
        <DataListInput />
        <div className="form-section-1">
          <DataListInput />
          <DataListInput />
        </div> */}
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