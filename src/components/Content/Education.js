
import React, { Component } from 'react'
import Widecard from '../Widecard'

class Education extends Component {
    render() {
        return (
            <div className="condiv education">
                <h1 className="subtopic">Experience &amp; Education</h1>
                <Widecard
                    title="Full Stack Software Engineer"
                    where="Freelance / Remote"
                    from="2020"
                    to="Present"
                    desc="Designing and developing end-to-end web applications. Responsible for architecture decisions, code reviews, and deployment pipelines."
                    tags={['React', 'Node.js', 'PostgreSQL', 'Docker']}
                />
                <Widecard
                    title="B.Eng. — Computer Engineering"
                    where="BOATY University"
                    from="2021"
                    to="2025"
                    desc="Focusing on software engineering, algorithms, data structures, and distributed systems."
                    tags={['Algorithms', 'OS', 'Networking', 'Databases']}
                />
                <Widecard
                    title="Open-Source Contributor"
                    where="GitHub"
                    from="2022"
                    to="2025"
                    desc="Contributing to open-source projects and building developer tooling."
                    tags={['Open Source', 'TypeScript', 'GitHub Actions']}
                />
            </div>
        )
    }
}
export default Education
