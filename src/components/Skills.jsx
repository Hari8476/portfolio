import {
    FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, FaAws, FaDocker, FaGitAlt
} from 'react-icons/fa';
import {
    SiNextdotjs, SiTailwindcss, SiExpress, SiPostgresql, SiMongodb, SiTypescript, SiGithubactions
} from 'react-icons/si';
import { IoLogoJavascript } from 'react-icons/io5';
import { Atom, Server, Code2, Cloud, Terminal } from 'lucide-react';

const Skills = () => {
    const skills = [
        {
            name: 'Front-end Development',
            icon: <Atom size={40} style={{ color: '#61DAFB' }} />,
            techs: [
                { icon: <FaReact />, color: '#61DAFB', name: 'React' },
                { icon: <SiNextdotjs />, color: '#ffffff', name: 'Next.js' },
                { icon: <FaHtml5 />, color: '#E34F26', name: 'HTML5' },
                { icon: <FaCss3Alt />, color: '#1572B6', name: 'CSS3' },
                { icon: <SiTailwindcss />, color: '#06B6D4', name: 'Tailwind' }
            ]
        },
        {
            name: 'Back-end Systems',
            icon: <Server size={40} style={{ color: '#539E43' }} />,
            techs: [
                { icon: <FaNodeJs />, color: '#339933', name: 'Node.js' },
                { icon: <SiExpress />, color: '#ffffff', name: 'Express' },
                { icon: <SiPostgresql />, color: '#4169E1', name: 'PostgreSQL' },
                { icon: <SiMongodb />, color: '#47A248', name: 'MongoDB' }
            ]
        },
        {
            name: 'Programming',
            icon: <Code2 size={40} style={{ color: '#F7DF1E' }} />,
            techs: [
                { icon: <IoLogoJavascript />, color: '#F7DF1E', name: 'JavaScript' },
                { icon: <SiTypescript />, color: '#3178C6', name: 'TypeScript' },
                { icon: <FaPython />, color: '#3776AB', name: 'Python' }
            ]
        },
        {
            name: 'Cloud & DevOps',
            icon: <Cloud size={40} style={{ color: '#FF9900' }} />,
            techs: [
                { icon: <FaAws />, color: '#FF9900', name: 'AWS' },
                { icon: <FaDocker />, color: '#2496ED', name: 'Docker' },
                { icon: <SiGithubactions />, color: '#2088FF', name: 'CI/CD' },
                { icon: <FaGitAlt />, color: '#F05032', name: 'Git' }
            ]
        },
        {
            name: 'Software Logic',
            icon: <Terminal size={40} style={{ color: '#ffffff' }} />,
            techs: [
                { icon: <Terminal size={14} />, color: '#ffffff', name: 'Logic' },
                { icon: <Terminal size={14} />, color: '#ffffff', name: 'DSA' },
                { icon: <Terminal size={14} />, color: '#ffffff', name: 'Systems' }
            ]
        },
    ];

    return (
        <section id="skills" className="skills">
            <div className="section-header">
                <h2 className="section-title">Technical <span className="highlight-blue">Skills</span></h2>
                <div className="section-underline"></div>
            </div>
            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-card glass">
                        <div className="skill-icon">{skill.icon}</div>
                        <h3>{skill.name}</h3>
                        <div className="tech-icons-row">
                            {skill.techs.map((tech, i) => (
                                <div key={i} className="tech-icon-item" title={tech.name}>
                                    <span className="icon-box" style={{ color: tech.color }}>{tech.icon}</span>
                                    <span className="tech-name">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
