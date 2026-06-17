import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <h1 className="brand">24 Frames</h1>
      <nav>
        <ul>
          <li>
            <a href="#hero">Home</a>
          </li>
          <li>
            <a href="#shots">Camera Shots</a>
          </li>
          <li>
            <a href="#audio">Audio</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
