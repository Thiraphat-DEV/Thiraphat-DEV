import React, { Component } from "react";
import Social from "../Social";

class Contact extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Email: "thiraboaty@gmail.com",
      Tel: "+66 83-452-7401",
      Instagram: "@BOATY",
    };
  }
  render() {
    const { Email, Tel, Instagram } = this.state;
    return (
      <div className="condiv contact">
        <h1 className="subtopic">Get In Touch</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', lineHeight: '1.8', marginBottom: '40px' }}>
          I'm currently open to new opportunities. Whether you have a project idea, a job offer,
          or just want to say hello — my inbox is always open!
        </p>
        <a
          href={`mailto:${Email}`}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--accent)',
            border: '1px solid var(--accent)', borderRadius: '8px',
            padding: '14px 28px', marginBottom: '40px', transition: 'background .25s'
          }}
        >
          <i className="fas fa-envelope"></i>{Email}
        </a>
        <div style={{ display: 'flex', gap: '16px', flexDirection: 'column', marginBottom: '8px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '.85rem', color: 'var(--text-muted)' }}>
            <i className="fas fa-phone" style={{ color: 'var(--accent)', marginRight: '8px' }}></i>{Tel}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '.85rem', color: 'var(--text-muted)' }}>
            <i className="fab fa-instagram" style={{ color: 'var(--accent)', marginRight: '8px' }}></i>{Instagram}
          </span>
        </div>
        <Social />
      </div>
    );
  }
}
export default Contact;

