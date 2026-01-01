import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar-container">
            <div className="navbar glass">
                <div className="logo">
                    pawan<span>.</span>
                </div>
                <ul className="nav-links">
                    <li><a href="#home" className="active">Home</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
