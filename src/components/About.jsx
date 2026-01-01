import React from 'react';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about-content">
                <div className="about-text">
                    <div className="section-header">
                        <h2 className="section-title">About <span className="highlight-blue">Me</span></h2>
                        <div className="section-underline"></div>
                    </div>
                    <p>
                        I am a passionate Full Stack Developer dedicated to building efficient and scalable digital solutions.
                        With a background in modern web technologies, I focus on creating seamless user experiences
                        that combine aesthetic design with robust functionality.
                    </p>
                    <p>
                        My journey in tech began with a curiosity about how things work on the internet, which evolved into
                        a professional career building everything from simple landing pages to complex enterprise applications.
                    </p>
                    <div className="about-stats">
                        <div className="stat-item">
                            <h3>3+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div className="stat-item">
                            <h3>20+</h3>
                            <p>Projects Finished</p>
                        </div>
                        <div className="stat-item">
                            <h3>15+</h3>
                            <p>Happy Clients</p>
                        </div>
                    </div>
                </div>
                <div className="about-image glass">
                    <div className="about-placeholder"></div>
                </div>
            </div>
        </section>
    );
};

export default About;
