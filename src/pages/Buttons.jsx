import { useState } from "react";
import Button from "../components/ui/Button";

const Buttons = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Buttons</h2>
      <p>Demonstrating reusable button variants, sizes, and states.</p>
      <div style={{ margin: "16px 0" }}>
        <Button variant="primary" size="sm" onClick={() => setCount((c) => c + 1)}>
          Primary (SM)
        </Button>
        <Button variant="primary" size="md" onClick={() => setCount((c) => c + 1)}>
          Primary (MD)
        </Button>
        <Button variant="danger" size="lg" onClick={() => setCount((c) => c + 1)}>
          Destructive (LG)
        </Button>
        <Button variant="outline" size="md" disabled>
          Disabled
        </Button>
      </div>
      <p>Clicked: {count} time(s)</p>
      <div style={{ marginTop: "18px" }}>
        <Button variant="primary" size="md" onClick={() => setCount(0)}>
          Reset Count
        </Button>
      </div>
    </>
  );
};

export default Buttons;