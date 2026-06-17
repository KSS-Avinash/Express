import React from "react";

export default function Audio() {
  return (
    <section id="audio" className="section">
      <div className="section-inner">
        <h2>Audio</h2>
        <div className="audio-layout">
          <div className="audio-image">
            <img
              src="/Screenshot%202026-06-17%20212639.png"
              alt="Audio Screenshot"
            />
          </div>
          <div className="audio-content">
            <div className="audio-card">
              <h3>Dialog & Performance</h3>
              <p>Capture clean dialogue for immersive storytelling.</p>
            </div>
            <div className="audio-card">
              <h3>Sound Effects & Foley</h3>
              <p>Add realism through custom sound effects.</p>
            </div>
            <div className="audio-card">
              <h3>Ambience & Atmosphere</h3>
              <p>Create mood and environment with ambient sounds.</p>
            </div>
          </div>
        </div>
        <p className="note">
          Professional filmmaking relies on both visuals and sound to tell
          compelling stories.
        </p>
      </div>
    </section>
  );
}
