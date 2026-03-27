const Introduction = () => {
  return (
    <>
      <h2>Welcome to Modular Component Showcase</h2>
      <p>Explore reusable UI elements for a production-ready design system.</p>
      <div style={{ marginTop: "18px" }}>
        <strong>Key features included:</strong>
        <ul style={{
          marginTop: "10px",
          paddingLeft: "22px",
          listStyleType: "disc",
          color: "#334155"
        }}>
          <li>Adaptive sidebar navigation</li>
          <li>Theme switcher (light/dark mode) with smooth transitions</li>
          <li>Reusable inputs, buttons, cards, toast notifications</li>
          <li>Responsive layout for desktop and mobile</li>
          <li>Create, update, and scale component library easily</li>
        </ul>
      </div>
    </>
  );
};

export default Introduction;