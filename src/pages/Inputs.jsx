import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Inputs = () => {
  const [form, setForm] = useState({ name: "", user: "", email: "" });
  const [message, setMessage] = useState("");

  return (
    <>
      <h2>Inputs</h2>
      <p>Compound input form with validation states and accessible hints.</p>
      <Input
        label="Full Name"
        required
        onValue={(v) => setForm((prev) => ({ ...prev, name: v }))}
      />
      <Input
        label="Username"
        required
        onValue={(v) => setForm((prev) => ({ ...prev, user: v }))}
      />
      <Input
        label="Email"
        type="email"
        required
        onValue={(v) => setForm((prev) => ({ ...prev, email: v }))}
      />
      <div style={{ marginTop: "14px" }}>
        <Button
          variant="primary"
          onClick={() => {
            if (form.name && form.user && form.email) {
              setMessage(`Saved: ${form.name} (${form.user})`);
            } else {
              setMessage("Please fill all fields and valid email.");
            }
          }}
        >
          Save profile
        </Button>
      </div>
      {message && <p style={{ marginTop: "12px", color: "#334155" }}>{message}</p>}
    </>
  );
};

export default Inputs;