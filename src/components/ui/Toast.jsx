import { useEffect } from "react";

const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      position: "fixed",
      top: "20px",
      right: "20px",
      background: "#333",
      color: "#fff",
      padding: "10px"
    }}>
      {message}
    </div>
  );
};

export default Toast;