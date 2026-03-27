const Card = ({ title, subtitle, body, footer, variant = "default", children }) => {
  const variantStyles = {
    default: {
      border: "1px solid #e2e8f0",
      background: "linear-gradient(180deg, #ffffff, #f8fafc)"
    },
    highlighted: {
      border: "1px solid #a5b4fc",
      background: "linear-gradient(180deg, #eff6ff, #eef2ff)"
    },
    muted: {
      border: "1px solid #cbd5e1",
      background: "linear-gradient(180deg, #f8fafc, #edf2f7)"
    }
  };

  return (
    <div className="card-panel" style={variantStyles[variant] || variantStyles.default}>
      <h3>{title}</h3>
      {subtitle && (
        <p
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            margin: "4px 0 10px",
            color: "#1f2937"
          }}
        >
          {subtitle}
        </p>
      )}
      <p style={{ marginBottom: "12px", color: "#334155" }}>{body}</p>
      {children}
      {footer && <div style={{ marginTop: "10px", color: "#475569", fontWeight: 500 }}>{footer}</div>}
    </div>
  );
};


export default Card;