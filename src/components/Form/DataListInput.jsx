import React, { useState } from 'react';
import "./DataListInput.css";
import Select from "react-select";

const DataListInput = ({ options, value, onChange }) => {
    const data = options?.map((opt) => ({
        value: opt,
        label: opt,
    })) ?? [];

    const selectedOption = data.find((item) => item.value === value) || null;
    // console.log(selectedOption );
    // console.log( value)
    const handleChange = (option) => {
        if (onChange) {
            onChange(option ? option.value : "");
        }
    };

    const [isClearable] = useState(true);
    const [isSearchable] = useState(true);
    const [isDisabled] = useState(false);
    const [isLoading] = useState(false);
    const [isRtl] = useState(false);

    return (
        <div className="search-select-main-div">
            <Select
                className="Select-Class"
                classNamePrefix="select"
                isDisabled={isDisabled}
                isLoading={isLoading}
                isClearable={isClearable}
                isRtl={isRtl}
                isSearchable={isSearchable}
                options={data}
                value={selectedOption}
                onChange={handleChange}
                id="select-1"
            />
        </div>
    );
};

export default DataListInput;
