import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                {/* Left Section */}
                <div className="hero-left">
                    <p className="hero-title ">
                        Hi<br />
                        I'm <span className="highlight-blue">HariChandra Prasad Karrothu</span>,<br />
                        a <span className="underline-yellow">MERN Stack Developer</span>
                    </p>
                    <p className="hero-description">
                        Building beautiful, scalable, and user-friendly web applications with responsive front-end designs and efficient back-end systems. Passionate about creating digital experiences that make a difference.
                    </p>
                    <div className="hero-cta">
                        <button className="btn-primary">
                            Download CV <Download size={18} />
                        </button>
                        <div className="social-links">
                            <a href="#" className="social-icon glass"><Github size={20} /></a>
                            <a href="#" className="social-icon glass"><Linkedin size={20} /></a>
                            <a href="#" className="social-icon glass"><Mail size={20} /></a>
                        </div>
                    </div>
                </div>

                {/* Middle Section (Profile Photo Placeholder) */}
                <div className="hero-middle">
                    <div className="profile-photo-container">
                        {/* Note: In a real app, you'd use an <img> tag here. 
                 I'll use a placeholder for now as per image layout. */}
                        <div className="profile-placeholder"></div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="hero-right">
                    <div className="info-card">
                        <h3>ABOUT ME</h3>
                        <p>Passionate full-stack developer with expertise in modern web technologies. I create innovative solutions that bridge the gap between design and functionality.</p>
                        <a href="#about" className="learn-more">LEARN MORE &rarr;</a>
                    </div>

                    <div className="info-card">
                        <h3>PROJECTS</h3>
                        <p>Explore my portfolio of web applications, featuring responsive designs, efficient backends, and seamless user experiences.</p>
                        <a href="#projects" className="learn-more">BROWSE PORTFOLIO &rarr;</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
