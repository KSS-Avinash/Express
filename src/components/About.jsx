import React from "react";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-inner">
        <h2>About</h2>
        <p className="lead">
          24 Frames is a concise resource for filmmakers — exploring
          composition, camera movement, and sound design to help storytellers
          craft meaningful scenes.
        </p>
        <div
          style={{
            maxWidth: 1000,
            margin: "24px auto 0",
            textAlign: "center",
            color: "rgba(255,255,255,0.95)",
          }}
        >
          <p>
            We focus on practical techniques, approachable explanations, and
            creative exercises to develop your visual voice.
          </p>
        </div>
      </div>
    </section>
  );
}
