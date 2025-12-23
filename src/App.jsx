import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { About, Contact, Home, Projects } from "./pages";
import Navbar from "./components/Navbar";
import ConstellationBG from "./components/ConstellationBG";

const App = () => {
  return (
    <main className="bg-transparent relative min-h-screen overflow-hidden">
      <ConstellationBG />
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </main>
  );
};

export default App;
