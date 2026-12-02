import './InputText.css';

const InputText = ({ placeholder, value, onChange, type = "text", min, step }) => {
  return (
    <input
      className="inputText"
      type={type}
      min={min}
      step={step}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default InputText;
