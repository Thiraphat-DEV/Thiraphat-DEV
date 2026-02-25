
import React, { Component } from 'react'

class Social extends Component {
    render() {
        return (
            <div className="social">
                <a href="https://www.linkedin.com/in/ThiraphatChorakhe/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="https://github.com/Thiraphat-DEV" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <i className="fab fa-github"></i>
                </a>
                <a href="https://www.facebook.com/thiraphat.boat/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                </a>
                <a href="mailto:thiraboaty@gmail.com" aria-label="Email">
                    <i className="fas fa-envelope"></i>
                </a>
            </div>
        )
    }
}
export default Social;
