
import React, { Component } from 'react';

class Skills extends Component {
    constructor(props) {
        super(props)
        this.state = {
            categories: [
                { label: 'FRONTEND',          skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3 / SCSS', 'Tailwind CSS'] },
                { label: 'BACKEND',           skills: ['Node.js', 'Express', 'REST API', 'GraphQL', 'Python', 'C', 'SQL'] },
                { label: 'DATABASE & CLOUD',  skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'AWS', 'Docker', 'CI/CD'] },
                { label: 'TOOLS & PRACTICES', skills: ['Git', 'Linux / Vim', 'Agile / Scrum', 'System Design', 'Code Review', 'Problem Solving'] },
            ]
        }
    }
    render() {
        const { categories } = this.state
        return (
            <div className="condiv skill">
                <h1 className="subtopic">Tech Stack</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                    {categories.map((cat) => (
                        <div key={cat.label} style={{
                            background: 'var(--bg-alt)',
                            border: '1px solid rgba(100,255,218,.1)',
                            borderRadius: '12px',
                            padding: '24px',
                            transition: 'border-color .25s, transform .25s'
                        }}>
                            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '.78rem', color: 'var(--accent)', letterSpacing: '.1em', marginBottom: '16px' }}>{cat.label}</p>
                            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', listStyle: 'none', padding: 0 }}>
                                {cat.skills.map((s) => (
                                    <li key={s} className="skill-tag">{s}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Skills;
