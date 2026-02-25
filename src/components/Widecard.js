
import React, { Component } from 'react'

class Widecard extends Component {
    render() {
        const { title, where, from, to, desc, tags } = this.props
        return (
            <div className="widecard">
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '.78rem', color: 'var(--accent)', letterSpacing: '.08em', marginBottom: '6px' }}>
                    {from} — {to}
                </p>
                <h3>{title}</h3>
                <p className="text" style={{ fontSize: '.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>{where}</p>
                {desc && <p style={{ fontSize: '.9rem', color: 'var(--text)', lineHeight: '1.7', marginBottom: '12px' }}>{desc}</p>}
                {tags && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {tags.map(tag => (
                            <span key={tag} style={{
                                fontFamily: 'var(--font-mono)', fontSize: '.75rem',
                                color: 'var(--accent)', background: 'rgba(100,255,218,.07)',
                                borderRadius: '4px', padding: '3px 10px'
                            }}>{tag}</span>
                        ))}
                    </div>
                )}
            </div>
        )
    }
}
export default Widecard
