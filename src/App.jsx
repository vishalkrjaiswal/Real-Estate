import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import PropertyBuy from "./pages/PropertyBuy";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/buy" element={<PropertyBuy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;