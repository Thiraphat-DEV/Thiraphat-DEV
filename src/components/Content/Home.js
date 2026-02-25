
import React, { Component } from 'react'
import Social from '../Social'
import ReactTyping from 'react-typing-effect'

class Home extends Component {
    render() {
        return (
            <div className="condiv home">
                <div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '.95rem', color: 'var(--accent)', marginBottom: '16px' }}>
                        Hi, my name is
                    </p>
                    <ReactTyping
                        text={['Thiraphat C.', 'Full Stack Engineer', 'Code For Life']}
                        className="typing"
                        speed={100}
                        eraseDelay={1500}
                    />
                    <p style={{ fontSize: '1rem', color: 'var(--text-muted)', maxWidth: '500px', lineHeight: '1.8', margin: '24px 0 40px' }}>
                        I build scalable, high-performance web applications end-to-end —
                        from intuitive frontend experiences to robust backend systems.
                    </p>
                    <Social />
                </div>
            </div>
        )
    }
}
export default Home;
