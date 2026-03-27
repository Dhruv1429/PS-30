import { useState } from "react";

const Input = ({ label, type = "text", required = false, onValue }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const validate = (val) => {
    if (required && !val.trim()) {
      return `${label} is required`;
    }
    if (type === "email" && val && !/^\S+@\S+\.\S+$/.test(val)) {
      return "Please enter a valid email address";
    }
    if (type === "text" && val.length > 25) {
      return "Text cannot be longer than 25 characters";
    }
    return "";
  };

  const onChange = (e) => {
    const val = e.target.value;
    setValue(val);
    const err = validate(val);
    setError(err);
    if (!err && onValue) onValue(val);
  };

  return (
    <div className="input-group">
      <label>{label} {required && <span style={{ color: "#dc2626" }}>*</span>}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={required ? `Enter ${label} (required)` : `Enter ${label}`}
        aria-invalid={!!error}
      />
      <div className="hint">Use strong values for best UX.</div>
      {error && <div className="error">{error}</div>}
    </div>
  );
};

export default Input;