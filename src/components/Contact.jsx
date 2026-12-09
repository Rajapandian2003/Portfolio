import { useState } from 'react';
import { PhoneCall, Mail, Send, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const { ref, visible } = useReveal(0.12);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setStatus('Please enter your name and email.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}`
    );
    window.location.href = `${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email client...');
    setForm({ name: '', email: '', phone: '' });
  };

  return (
    <section className="contact_wrapper" id="contact">
      <h1 className="section_title">Let&apos;s Talk ☎️</h1>

      <div
        className={`contact_section reveal ${visible ? 'is-visible' : ''}`}
        ref={ref}
      >
        <div className="social_box">
          <a
            href="https://maps.google.com/?q=Virudhunagar,Tamil+Nadu,India"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={20} /> {SOCIAL_LINKS.location}
          </a>
          <a href={SOCIAL_LINKS.phone}>
            <PhoneCall size={20} /> {SOCIAL_LINKS.phoneText}
          </a>
          <a href={SOCIAL_LINKS.email} target="_blank" rel="noopener noreferrer">
            <Mail size={20} /> {SOCIAL_LINKS.emailText}
          </a>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={20} /> Github
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon size={20} /> Linkedin
          </a>
        </div>

        <form className="contact_box" onSubmit={handleSubmit}>
          <p className="contact_heading">Contact Form :</p>

          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Enter Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label htmlFor="contact-phone">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="Enter Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <button type="submit">
            <Send size={16} /> Send
          </button>

          {status && <p className="form_status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
