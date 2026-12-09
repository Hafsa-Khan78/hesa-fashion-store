
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import CartPage from "./CartPage";
import Shop from "./shop";

import "./App.css";

function Home() {
  return (
    <>
      <Hero />
      <Products />
      <About />
      <Testimonials />
    </>
  );
}

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("hesaCartV2")
      );

      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("hesaCartV2", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/shop"
          element={<Shop cart={cart} setCart={setCart} />}
        />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route
          path="/cart"
          element={<CartPage cart={cart} setCart={setCart} />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
