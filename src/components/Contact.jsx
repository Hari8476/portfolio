import React from 'react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="section-header">
                <h2 className="section-title">Get In <span className="highlight-blue">Touch</span></h2>
                <div className="section-underline"></div>
            </div>
            <div className="contact-container">
                <div className="contact-info">
                    <div className="info-item">
                        <div className="info-icon glass"><MapPin size={24} /></div>
                        <div>
                            <h3>Location</h3>
                            <p>San Francisco, CA</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <div className="info-icon glass"><Mail size={24} /></div>
                        <div>
                            <h3>Email</h3>
                            <p>contact@pawan.info</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <div className="info-icon glass"><Phone size={24} /></div>
                        <div>
                            <h3>Phone</h3>
                            <p>+1 (123) 456-7890</p>
                        </div>
                    </div>
                </div>

                <form className="contact-form glass">
                    <div className="form-group">
                        <input type="text" placeholder="Name" required />
                    </div>
                    <div className="form-group">
                        <input type="email" placeholder="Email" required />
                    </div>
                    <div className="form-group">
                        <textarea placeholder="Message" rows="5" required></textarea>
                    </div>
                    <button type="submit" className="btn-primary">
                        Send Message <Send size={18} />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
