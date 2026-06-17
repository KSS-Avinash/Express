import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Shots from "./components/Shots";
import Audio from "./components/Audio";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Shots />
        <Audio />
        <About />
      </main>
      <Footer />
    </div>
  );
}
