//import React from "react";
import "./AboutMe.css"; // Create this file for custom styles

function AboutMe() {
    return (
        <section className="about-me-section" id='about-me'>
            <img
                src="/my-photo.jpg" // Place your image in the public folder and rename as needed
                alt="Myself"
                className="about-me-photo"
            />
            <div className="about-me-text">
                <h2>Keagan Potash</h2>
                <p>
I’m a fourth-year Software Engineering student at the University of Victoria with a passion for tackling challenging technical problems and building well-designed systems. Raised in Kelowna, BC, I grew up playing football and hockey and skiing, which shaped my teamwork, discipline, and resilience. I aim to combine strong technical skills with clear communication and collaboration to create meaningful, high-impact software.                </p>
            </div>
        </section>
    );
}

export default AboutMe;