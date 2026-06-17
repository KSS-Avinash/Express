import React from "react";

export default function Shots() {
  return (
    <section id="shots" className="section">
      <div className="section-inner shots-section">
        <div className="shots-layout">
          <div className="shots-image">
            <img
              src="https://s.studiobinder.com/wp-content/uploads/2019/09/Camera-Shots-Chart-of-Camera-Shot-Sizes-Diagram-Infographic-StudioBinder.png.webp"
              alt="Camera Shots Chart"
            />
          </div>

          <div className="shots-content">
            <div className="section-heading">
              <h2>Camera Shots</h2>
            </div>

            <div className="shots-grid">
              <div className="shot-card">
                <h3>Wide Shot</h3>
                <p>
                  Establish the scene and show how the subject fits into the
                  environment.
                </p>
              </div>

              <div className="shot-card">
                <h3>Medium Shot</h3>
                <p>
                  Balance character and surroundings while keeping important
                  context visible.
                </p>
              </div>

              <div className="shot-card">
                <h3>Close-Up</h3>
                <p>
                  Bring the viewer into the subject’s emotions and reveal fine
                  details.
                </p>
              </div>

              <div className="shot-card">
                <h3>Over The Shoulder</h3>
                <p>
                  Provide a conversational point of view to connect the audience
                  with the interaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
