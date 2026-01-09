import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./components/Index";
import About from "./components/About";
import Salesforce_service from "./components/Salesforce_service";
import Industries from "./components/Industries";
import Ms_Dynamics from "./components/Ms_Dynamics";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/salesforce_service" element={<Salesforce_service />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/ms_dynamics" element={<Ms_Dynamics />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
