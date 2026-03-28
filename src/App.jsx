import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/layout";
import Introduction from "./pages/Introduction";
import Buttons from "./pages/Buttons";
import Cards from "./pages/Cards";
import Inputs from "./pages/Inputs";
import { ThemeProvider } from "./Context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/PS-30-Modular-Component-Showcase-Application/">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Introduction />} />
            <Route path="buttons" element={<Buttons />} />
            <Route path="cards" element={<Cards />} />
            <Route path="inputs" element={<Inputs />} />
          </Route>
          <Route path="*" element={<div style={{ padding: "20px" }}><h2>Page not found</h2></div>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;