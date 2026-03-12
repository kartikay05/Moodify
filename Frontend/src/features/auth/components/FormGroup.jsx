import React from "react";

const FormGroup = ({ label, name, placeholder, type="text", value, onChange }) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}:</label>
      <input
        value={value}
        onChange={onChange}
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        required
      />
    </div>
  );
};

export default FormGroup;
