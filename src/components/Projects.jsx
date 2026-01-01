import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            desc: 'A full-stack marketplace with real-time inventory and secure payments.',
            tags: ['React', 'Node.js', 'PostgreSQL'],
            image: 'https://via.placeholder.com/600x400/111/444?text=E-Commerce'
        },
        {
            title: 'AI Portfolio Generator',
            desc: 'Tool that creates professional portfolios from social profiles using LLMs.',
            tags: ['Next.js', 'OpenAI', 'Tailwind'],
            image: 'https://via.placeholder.com/600x400/111/444?text=AI+Portfolio'
        },
        {
            title: 'Task Management System',
            desc: 'Collaborative platform for teams with real-time updates and analytics.',
            tags: ['TypeScript', 'Firebase', 'Framer Motion'],
            image: 'https://via.placeholder.com/600x400/111/444?text=Task+Manager'
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="section-header">
                <h2 className="section-title">Featured <span className="highlight-blue">Projects</span></h2>
                <div className="section-underline"></div>
            </div>
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card glass">
                        <div className="project-image">
                            <img src={project.image} alt={project.title} />
                        </div>
                        <div className="project-info">
                            <div className="project-tags">
                                {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                            </div>
                            <h3>{project.title}</h3>
                            <p>{project.desc}</p>
                            <div className="project-links">
                                <a href="#"><Github size={20} /></a>
                                <a href="#"><ExternalLink size={20} /></a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
