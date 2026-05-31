import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admission from "./pages/Admission";
import Departments from "./pages/Departments";
import Faculty from "./pages/Faculty";
import Syllabus from "./pages/Syllabus";

function App() {
  return (
    <BrowserRouter>

      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/contact">Contact</Link> |{" "}
        <Link to="/admission">Admission</Link> |{" "}
        <Link to="/departments">Departments</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admission" element={<Admission />} />

        {/* Nested Route */}
        <Route path="/departments" element={<Departments />}>
          <Route path="faculty" element={<Faculty />} />
          <Route path="syllabus" element={<Syllabus />} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;