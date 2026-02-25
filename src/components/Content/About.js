
import React, { Component } from 'react'

class About extends Component {
    render() {
        return (
            <div className="condiv about">
                <h1 className="subtopic">About Me</h1>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '60px', alignItems: 'start' }}>
                    <div>
                        <p>Hello! I'm <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Thiraphat</span>, a Full Stack Senior Software Engineer based in Thailand. I enjoy crafting software that lives at the intersection of elegant design and reliable engineering.</p>
                        <p style={{ marginTop: '16px' }}>I started coding because I believe technology should make life better, and I've never stopped learning. My current focus areas include modern frontend frameworks, cloud-native architecture, and developer tooling.</p>
                        <dl style={{ marginTop: '28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' }}>
                            <dt style={{ fontFamily: 'var(--font-mono)', fontSize: '.78rem', color: 'var(--accent)', letterSpacing: '.08em' }}>EMAIL</dt>
                            <dd style={{ fontSize: '.9rem', color: 'var(--text)', marginBottom: '8px' }}>thiraboaty@gmail.com</dd>
                            <dt style={{ fontFamily: 'var(--font-mono)', fontSize: '.78rem', color: 'var(--accent)', letterSpacing: '.08em' }}>PHONE</dt>
                            <dd style={{ fontSize: '.9rem', color: 'var(--text)', marginBottom: '8px' }}>+66 83-452-7401</dd>
                            <dt style={{ fontFamily: 'var(--font-mono)', fontSize: '.78rem', color: 'var(--accent)', letterSpacing: '.08em' }}>INSTAGRAM</dt>
                            <dd style={{ fontSize: '.9rem', color: 'var(--text)', marginBottom: '8px' }}>@BOATY</dd>
                        </dl>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <img
                            src="https://images.unsplash.com/photo-1573767291321-c0af2eaf5266?ixlib=rb-1.2.1&auto=format&fit=crop&w=762&q=80"
                            alt="Thiraphat C."
                            className="profile"
                            style={{ display: 'block', width: '100%', borderRadius: '12px', filter: 'grayscale(20%) contrast(1.05)' }}
                        />
                    </div>
                </div>
            </div>
        )
    }
}
export default About;
